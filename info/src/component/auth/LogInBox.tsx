import styled from '@emotion/styled'
import AuthInput from "./AuthInput"

const LoginContainer = styled.div`
    background-color:#fff;
    width:400px;
    height:500px;
    border: solid 2px #E6E8EC;
    border-radius:20px;
    overflow:hidden;
`
export default function LogInBox(){
    return(
        <LoginContainer>
            <AuthInput>이메일</AuthInput>
        </LoginContainer>
    )
}