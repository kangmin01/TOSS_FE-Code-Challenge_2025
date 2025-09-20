import "modern-normalize";
import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {openFormModal} from "./ModalFormPage";
import './index.css'

const App = () => {
    const handleClick = async () => {
        const result = await openFormModal();
        console.log("result ::", result);
    };

    return (
        <div className="flex w-full h-screen items-center justify-center">
            <button
                onClick={handleClick}
                className="px-5 py-3 bg-blue-600 text-white rounded-lg cursor-pointer shadow-xl hover:bg-blue-500"
            >
                🚀 신청 폼 작성하기
            </button>
        </div>
    );
};
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App/>
    </StrictMode>
);
