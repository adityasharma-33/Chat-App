import Alluser from "../Components/Alluser";
import Header from "../Components/Header";
function Alluserpage(){
    return(
        <>
             <div className="w-screen h-screen flex flex-col overflow-hidden">
                <div className="sticky top-0 z-50">
                <Header/>
            </div>
             <div className="flex-1 overflow-y-auto">
                <Alluser/>
         </div>
         </div>
        </>
    )
}
export default Alluserpage;