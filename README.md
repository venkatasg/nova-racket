# Racket for Nova

This extension adds support for the Racket programming language to Nova.

## Features

* **Syntax Highlighting:** Provides syntax highlighting for Racket files.
* **Language Server Protocol (LSP):** Integrates with the `racket-langserver` to provide code completion, hover information, jump to definition, find references, diagnostics, code formatting, code actions, signature help, and renaming.
* **REPL Support:** Run Racket files and selections in a REPL.
* **Macro Stepper:** Open a Macro Stepper for the selected code.

## Installation

1. Open the Nova Extension Library.
2. Search for "Racket".
3. Click "Install".

## Usage

* **Run Racket File:** Open a Racket file and choose "Run Racket File" from the "Editor" menu.
* **Run Racket Selection:** Select some Racket code and choose "Run Racket Selection" from the "Editor" menu.
* **Open Macro Stepper:** Select some Racket code and choose "Open Macro Stepper" from the "Editor" menu.

## Requirements

This extension requires that you have the `racket-langserver` installed. You can install it by running the following command in your terminal:

```
raco pkg install racket-langserver
```

## Configuration

This extension contributes the following settings:

* `racket.racketPath`: The path to the `racket` executable.
* `racket.racketLangserverPath`: The path to the `racket-langserver` executable.

## License

MIT
