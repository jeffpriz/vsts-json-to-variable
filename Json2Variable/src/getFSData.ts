import * as path from 'path';
import * as gfs from 'fs';
import * as tl from 'azure-pipelines-task-lib';

export async function OpenFile(filename:string):Promise<string>
{
    var completeSuccess:boolean = true;
    var filecontent:string = "";
     return new Promise<string>(async (resolve, reject) => {
        try {
             filecontent =  gfs.readFileSync(filename,"utf8");
             tl.debug("File content is: ");
             tl.debug(filecontent);
            resolve(filecontent);
        }
        catch(err)
        {
            
            reject(err);
        }
        
    });
}   

export async function WriteFile(filename:string, fileData:object):Promise<any>
{
    var completeSuccess:boolean = false;
    var filecontent:string = JSON.stringify(fileData);
     return new Promise<boolean>(async (resolve, reject) => {
        try {
             gfs.writeFileSync(filename,filecontent);
             completeSuccess=true;
             tl.debug("File content is: ");
             tl.debug(filecontent);
            resolve(completeSuccess);
        }
        catch(err)
        {

            
            reject(err);
        }
        
    });
}

