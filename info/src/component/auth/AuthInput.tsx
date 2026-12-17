import styled from '@emotion/styled'


const AuthContainer = styled.div`
    width:100%;
    height:100vh;
`
const Label = styled.div`
    color:#757575;
    font-size:14px;
    margin: 0 20px 0 20px;
`
const Input = styled.input`
    width:100%;
    height:50px;
    background-color:#F1F3F6;
    box-sizing:border-box;
    color:#757575;
    font-size:14px;
    outline:none;
    border:none;
`

interface authBoxProps{
    children : string;
}
export default function authBox({children}:authBoxProps){
    return(
        <AuthContainer>
            <Label>{children}</Label>
            <Input/>
        </AuthContainer>
    )
}