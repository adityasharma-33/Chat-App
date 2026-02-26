import { Navigate } from "react-router";
import Conversation from "../Components/Conversation";
import Header from "../Components/Header";
function Homepage(){
    return(
        <>   
         <div className="w-screen h-screen flex flex-col overflow-hidden">
                <div className="sticky top-0 z-50">
                <Header/>
            </div>
             <div className="flex-1 overflow-y-auto">
                <Conversation/>
         </div>
         </div>
        </>
    )
}
export default Homepage