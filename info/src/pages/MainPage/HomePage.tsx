import styled from "@emotion/styled"
import Header from "../../component/공통/Header"

interface mainProps{
    isLogined? : boolean
}
export default function MainPage({isLogined}:mainProps) {
    return(
        <Header isLogined={isLogined} />
    )
}
