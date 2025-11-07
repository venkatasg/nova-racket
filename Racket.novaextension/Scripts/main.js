
var langserver = null;

function getRacketPath() {
    return nova.config.get("racket.racketPath", "string");
}

exports.activate = function() {
    // Do work when the extension is activated
    langserver = new LanguageClient('racket-langserver', 'Racket Language Server', {
        path: getRacketPath(),
        args: ['-l', 'racket-langserver']
    });

    try {
        // Start the server
        langserver.start();
    }
    catch (err) {
        // If the server fails to start, show a notification
        nova.workspace.showErrorMessage(err);
    }

    nova.commands.register("racket.runFile", (workspace) => {
        if (nova.workspace.activeTextEditor) {
            const editor = nova.workspace.activeTextEditor;
            const doc = editor.document;
            if (doc.syntax === "racket") {
                const path = doc.path;
                const process = new Process(getRacketPath(), {
                    args: [path],
                    stdio: "pipe"
                });
                const lines = [];
                process.onStdout((line) => {
                    lines.push(line);
                });
                process.onStderr((line) => {
                    lines.push(line);
                });
                process.onDidExit((status) => {
                    const content = lines.join("");
                    nova.workspace.showInformativeMessage(content);
                });
                process.start();
            }
        }
    });

    nova.commands.register("racket.runSelection", (workspace) => {
        if (nova.workspace.activeTextEditor) {
            const editor = nova.workspace.activeTextEditor;
            const selectedRange = editor.selectedRange;
            if (!selectedRange.empty) {
                const selectedText = editor.getTextInRange(selectedRange);
                const process = new Process(getRacketPath(), {
                    args: ["-e", selectedText],
                    stdio: "pipe"
                });
                const lines = [];
                process.onStdout((line) => {
                    lines.push(line);
                });
                process.onStderr((line) => {
                    lines.push(line);
                });
                process.onDidExit((status) => {
                    const content = lines.join("");
                    nova.workspace.showInformativeMessage(content);
                });
                process.start();
            }
        }
    });

    nova.commands.register("racket.openMacroStepper", (workspace) => {
        if (nova.workspace.activeTextEditor) {
            const editor = nova.workspace.activeTextEditor;
            const selectedRange = editor.selectedRange;
            if (!selectedRange.empty) {
                const selectedText = editor.getTextInRange(selectedRange);
                const process = new Process(getRacketPath(), {
                    args: ["-e", `(require macro-debugger/stepper)(expand/step #'${selectedText})`],
                    stdio: "pipe"
                });
                const lines = [];
                process.onStdout((line) => {
                    lines.push(line);
                });
                process.onStderr((line) => {
                    lines.push(line);
                });
                process.onDidExit((status) => {
                    const content = lines.join("");
                    nova.workspace.showInformativeMessage(content);
                });
                process.start();
            }
        }
    });
};

exports.deactivate = function() {
    // Clean up state before the extension is deactivated
    if (langserver) {
        langserver.stop();
        langserver = null;
    }
};
