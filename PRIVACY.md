# Privacy Policy

The JSON to Variable task reads the JSON file you specify on the pipeline agent and creates pipeline variables from its contents for use by later tasks. The task does not send the file contents to the extension publisher or implement telemetry.

The task does not mark the generated variables as secret. File contents and variable values may also appear in pipeline debug logs. Do not use the task to process secrets or other sensitive data.

Your Azure DevOps organization and agent administrators control access to and retention of pipeline data and logs. Azure DevOps and other pipeline tasks may process this data under their own policies. For questions about this extension, [open an issue](https://github.com/jeffpriz/vsts-json-to-variable/issues); do not include sensitive data.
