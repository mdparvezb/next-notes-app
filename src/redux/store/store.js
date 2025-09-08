import { configureStore } from "@reduxjs/toolkit"
import appSlicer from "../feature/appSlicer"


const store  = configureStore({
    reducer: {
        appSlicer: appSlicer
    }
})

export default store