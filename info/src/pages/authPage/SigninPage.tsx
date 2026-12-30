import styled from '@emotion/styled'


import LogInBox from "../../component/auth/LogInBox"

const TitleBox = styled.div`
    min-height: 100vh;
    background-color: #F7F8FA;
    display: flex;
    justify-content: center;
    align-items: center;
`
interface signinprops {
    issuccess : () => void
}
export default function SigninPage({issuccess}:signinprops){
    return(
        <TitleBox>
            <LogInBox issuccess={issuccess}/>
        </TitleBox>
    )
}
