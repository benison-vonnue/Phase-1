// Task 7 (50 min) - Type Declarations for Third-Party Code
// 614. Install @types/node. Show how it adds types to Node built-ins.
// 615. Write a declaration file src/types/some-library.d.ts declaring a fictional untyped module with
// three exports
// 616. Use the satisfies operator: const palette = { primary: '#0D9488' } satisfies Record<string, string>
// - explain when it's better than a type annotation
// 617. Write ambient declaration for a build-tool global: declare const __APP_VERSION__: string

// import * as utils from "@/utils";
//
// utils.sum(12, 13);

const palatte = {
  primary: "#0D9488",
} satisfies Record<string, string>;
