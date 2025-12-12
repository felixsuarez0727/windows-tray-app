import { exec } from "child_process";

/**
 * Executes a PowerShell command and returns the output as an array of strings.
 * Each line is trimmed and empty lines are filtered out.
 *
 * @param {string} command - PowerShell command to execute, e.g.,
 *                           'Get-StartApps | Select-Object -ExpandProperty Name'
 * @returns {Promise<string[]>} - Resolves with an array of strings from the command output.
 *
 */
export const runPowershellList = (command) => {
  return new Promise((resolve, reject) => {
    exec(
      `powershell -Command "$OutputEncoding=[Console]::OutputEncoding=[Text.Encoding]::UTF8; ${command}"`,
      { encoding: "utf8" },
      (err, stdout) => {
        if (err) return reject(err);

        const list = stdout
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);

        resolve(list);
      }
    );
  });
};
