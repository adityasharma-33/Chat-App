import { Outlet } from 'react-router-dom';
import Header from "./Header";
function Layout(){
    return(
        <>
         <div className="w-screen h-screen flex flex-col overflow-hidden">
                <div className="sticky top-0 z-50">
                <Header/>
            </div>
             <div className="flex-1 overflow-y-auto">
                <Outlet/>
         </div>
         </div>
        </>
    )
}
export default Layout;