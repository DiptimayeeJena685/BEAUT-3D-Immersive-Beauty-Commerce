import {spawn} from "node:child_process";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
// Support Next's native CLI and managed preview's Vite-style host/port flags.
const args=process.argv.slice(2).filter(arg=>arg!=="--strictPort").map(arg=>arg==="--host"?"--hostname":arg.startsWith("--host=")?arg.replace("--host=","--hostname="):arg);
const child=spawn(process.execPath,[require.resolve("next/dist/bin/next"),"dev",...args],{stdio:"inherit"});
child.on("exit",(code,signal)=>{if(signal)process.kill(process.pid,signal);else process.exit(code??1)});
for(const signal of ["SIGINT","SIGTERM"])process.on(signal,()=>child.kill(signal));
