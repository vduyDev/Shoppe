export const saveAccessToken=(token:string)=>{
    localStorage.setItem("access_token",token);
}
export const removeAccessToken=()=>{
    localStorage.removeItem("access_token");
}
export const getAccessToken = ():string => localStorage.getItem("access_token") || "";

