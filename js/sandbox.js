function srcdoc() {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <script>
      function serialize(value) {
        if (value === undefined) return "undefined";
        if (value === null) return "null";
        if (typeof value === "number") return String(value);
        if (typeof value === "bigint") return value.toString() + "n";
        if (typeof value === "symbol") return value.toString();
        if (typeof value === "function") {
          return "[Function " + (value.name || "anonymous") + "]";
        }
        try {
          return JSON.stringify(value, function (_, v) {
            if (typeof v === "undefined") return "undefined";
            if (typeof v === "bigint") return v.toString() + "n";
            if (typeof v === "function") return "[Function]";
            return v;
          }, 2);
        } catch {
          return String(value);
        }
      }

      window.addEventListener("message", function (event) {
        const data = event.data || {};
        const logs = [];
        const fakeConsole = {
          log: function () {
            logs.push({
              level: "log",
              text: Array.from(arguments).map(serialize).join(" "),
            });
          },
          info: function () {
            logs.push({
              level: "info",
              text: Array.from(arguments).map(serialize).join(" "),
            });
          },
          warn: function () {
            logs.push({
              level: "warn",
              text: Array.from(arguments).map(serialize).join(" "),
            });
          },
          error: function () {
            logs.push({
              level: "error",
              text: Array.from(arguments).map(serialize).join(" "),
            });
          },
        };

        try {
          if (data.mode === "run") {
            const fn = new Function("console", data.code);
            const result = fn(fakeConsole);
            parent.postMessage(
              {
                id: data.id,
                ok: true,
                result: result === undefined ? null : serialize(result),
                logs: logs,
              },
              "*"
            );
            return;
          }

          if (data.mode === "challenge") {
            const exportNames = data.exports || [];
            const tests = data.tests || [];
            const tail =
              ";\\nreturn { " +
              exportNames
                .map(function (name) {
                  return (
                    name +
                    ": (typeof " +
                    name +
                    " !== 'undefined' ? " +
                    name +
                    " : undefined)"
                  );
                })
                .join(", ") +
              " };";
            const fn = new Function("console", data.code + tail);
            const ctx = fn(fakeConsole);

            function compile(run) {
              try {
                return new Function("ctx", "console", "return (" + run + ")");
              } catch (syntax) {
                return new Function("ctx", "console", run);
              }
            }

            Promise.all(
              tests.map(function (test) {
                try {
                  const value = compile(test.run)(ctx, fakeConsole);
                  return Promise.resolve(value).then(
                    function (passed) {
                      return { name: test.name, ok: !!passed };
                    },
                    function (err) {
                      return {
                        name: test.name,
                        ok: false,
                        error: String(err && err.message ? err.message : err),
                      };
                    }
                  );
                } catch (err) {
                  return Promise.resolve({
                    name: test.name,
                    ok: false,
                    error: String(err.message || err),
                  });
                }
              })
            ).then(function (results) {
              parent.postMessage(
                { id: data.id, ok: true, results: results, logs: logs },
                "*"
              );
            });
          }
        } catch (err) {
          parent.postMessage(
            {
              id: data.id,
              ok: false,
              error: String(err && err.message ? err.message : err),
              logs: logs,
            },
            "*"
          );
        }
      });
    </script>
  </body>
</html>`;
}

export function createSandbox() {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.style.display = "none";
  iframe.srcdoc = srcdoc();
  document.body.appendChild(iframe);

  let seq = 0;
  let ready = false;
  const pending = new Map();
  const waiters = [];
  iframe.addEventListener("load", () => {
    ready = true;
    while (waiters.length) waiters.shift()();
  });

  window.addEventListener("message", (event) => {
    const data = event.data;
    if (!data || typeof data.id !== "number") return;
    const waiter = pending.get(data.id);
    if (!waiter) return;
    pending.delete(data.id);
    waiter(data);
  });

  function whenReady() {
    if (ready) return Promise.resolve();
    return new Promise((resolve) => waiters.push(resolve));
  }

  function send(payload, timeoutMs = 2500) {
    const id = ++seq;
    return whenReady().then(
      () =>
        new Promise((resolve) => {
          const timer = setTimeout(() => {
            pending.delete(id);
            resolve({
              ok: false,
              error: "The sandbox timed out. You may have an infinite loop.",
              logs: [],
            });
          }, timeoutMs);
          pending.set(id, (data) => {
            clearTimeout(timer);
            resolve(data);
          });
          iframe.contentWindow?.postMessage({ ...payload, id }, "*");
        })
    );
  }

  return {
    run(code) {
      return send({ mode: "run", code });
    },
    challenge(code, spec) {
      return send({
        mode: "challenge",
        code,
        exports: spec.exports || [],
        tests: spec.tests || [],
      });
    },
    destroy() {
      iframe.remove();
    },
  };
}
