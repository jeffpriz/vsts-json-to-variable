# JSON to Variable

TFS and Azure DevOps build and release pipeline task that will read a JSON file (not JSON data from an api) and generate build and release variables to be used by other tasks in the build or release process.

This gives you the ability to read JSON files available at build or release time, the files can be something located on the File system available to build or release agents, or can be something read in from the Build source code, or in the build Artifact at release time. 

This means you can create some specific logic in your builds or releases based on the conditions based on JSON that is in Source control. 

Some uses might be to
* Release to a specific development sub-environment, giving developers some control at coding time
* Handling some versioning process through variables
* Extending agent specific conditions to your release process

I could only publish this update by changing the task ID, which has the unfortunate side-effect of messing up the installation for those who had it previously installed.  I've sent a query into the Marketplace team to see why this is happening.

NOTE -- with great power comes great responsibility, think through the implications of using this for what you are doing, just because you "Can" do something, doesn't always mean it's the "Right" choice.

[![Build Status](https://oneluckidev.visualstudio.com/OneLuckiDev/_apis/build/status/vsts-json-to-variable)](https://oneluckidev.visualstudio.com/OneLuckiDev/_build/latest?definitionId=16)


## Azure Dev Ops YAML
steps: --

` - task: OneLuckiDev.json2variable.vsts-json-to-variable.oneLuckiDevJson2Variable@1`
`  displayName: 'JSON to Variable'`
`  inputs:`
`    jsonFile: '-- your json file here --'`
`    shouldPrefixVariables: true `
`    variablePrefix: prefixNameHere`

## Functionality
This task reads a JSON file, parses through it an set variable values based on the structure of the JSON that was read in. Variable will be created or updated if the exist already. 

## Input Value usage
**JSON File**
 The Path to the JSON file to be read in and processed into variables


**Variable Name Prefix**
The initial prefix of the Variable names.  This lets you specify the root prefix, so you can utilize this task multiple times for multiple files and still organize them accordingly.

![input preview](images/taskSetup.PNG)
     

## Images
![json text](images/jsontext.png)
![task output](images/taskOutput.PNG)

## Source
[GitHub](https://github.com/jeffpriz/vsts-json-to-variable)

## Building
From `Json2Variable/` (Node 20.19+):

- `npm install`
- `npm test` - compiles to `.build/` and runs the mocha tests
- `npm run build` - type checks with `tsc` and bundles the task into a single `dist/json2variable.js` with esbuild
- `npm run package-extension` - bundles, stages only `task.json`, `icon.png` and the bundle into `_package/`, and creates the `.vsix` there

`dist/`, `_package/` and `*.vsix` are build output and are not committed.

## Release notes
### 2.0.2
- Added marketplace privacy, repository, and support links.

### 2.0.1
- Added the `Node24` execution handler. Agents use Node.js 24 when it is available (agent 4.265.1 or later) and fall back to `Node20_1`/`Node16` on older agents, so the task no longer depends on an end-of-life Node.js runner.
- Updated build dependencies (`@types/node` 24).

### 2.0.0
- The task is now bundled into a single file, which reduces the package from about 11 MB to under 200 KB.
- Updated `azure-pipelines-task-lib` to 5.x and other dependencies.
- Removed the Node 6 handler. Use 1.x if you still need it.

## Issues
[File an issue](https://github.com/jeffpriz/vsts-json-to-variable/issues)

## Privacy Policy

The JSON to Variable task reads the JSON file you specify on the pipeline agent and creates pipeline variables from its contents for use by later tasks. The task does not send the file contents to the extension publisher or implement telemetry.

The task does not mark the generated variables as secret. File contents and variable values may also appear in pipeline debug logs. Do not use the task to process secrets or other sensitive data.

Your Azure DevOps organization and agent administrators control access to and retention of pipeline data and logs. Azure DevOps and other pipeline tasks may process this data under their own policies. For questions about this extension, [open an issue](https://github.com/jeffpriz/vsts-json-to-variable/issues); do not include sensitive data.

## Credits
[Jeff Przylucki](http://www.oneluckidev.com)
