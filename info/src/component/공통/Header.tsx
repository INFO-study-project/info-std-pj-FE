import styled from "@emotion/styled"
import {Link} from "react-router-dom"
import Logo from "../../assets/StudyFit 스터디핏.svg"
import ProfilImg from "../../assets/profilestdf.svg"
import MessageImg from "../../assets/messagestdf.svg"
import { useState } from "react"


const HeaderContainer = styled.div`
    width:100%;
    height:60px;
    box-sizing:border-box;
    padding-left:150px;
    padding-right:150px;
    background-color:#fff;
    border:1px solid #E6E8EC;
    display:flex;
    align-items:center;
    justify-content:space-between;
    user-select:none;
`
const LogoImg = styled.img`
    cursor: pointer;
`
const SignupinContainer = styled.div`
    display:flex;
    flex-direction:row;
    align-items:center;
`
const LoginText = styled(Link)`
    width:100px;
    height:43px;
    color:#3A3F48;
    cursor: pointer;
    text-decoration:none;
    display:flex;
    justify-content:center;
    align-items:center;
`
const Signup = styled(Link)`
    width:100px;
    height:43px;
    background-color:#A8DCFF;
    color:#000;
    display:flex;
    justify-content:center;
    align-items:center;
    border-radius:10px;
    cursor: pointer;
    text-decoration:none;
    color:inherit;
`
const ProfilHeader = styled.div`
    display:flex;
    align-items:center;
    justify-content:center;
    gap:20px;
`
const Profil = styled.img`
    border-radius:50px;
    cursor: pointer;
    &:hover{
        filter:brightness(0.9);
    }
`
const MessageContainer = styled.div`
    width: 36px;
    height: 36px;
    padding: 7px;
    box-sizing: border-box;
    border-radius: 50%;
    cursor: pointer;
    &:hover{
        filter:brightness(0.9);
    }
`
const Message = styled.img`
    width:100%;
    height:100%;
    background:none;
    cursor: pointer;
`
const Container = styled.div`
    display:flex;
    justify-content:space-between;
    align-items:center;
    flex:1;
    margin-left:30px;
`
const Pagejuje = styled.div`
    display:flex;
    justify-content:center;
    align-items:center;
    gap: 20px;
    box-sizing:border-box;
`
const TextContainer = styled.div`
    width: 80px;
    height: 58px;
    box-sizing: border-box;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #5a606b;
    cursor: pointer;
    border-bottom: 3px solid transparent;

    &:hover {
        color: #000;
    }
    &:hover > p {
    transform: translateY(-1px);
    }

    &[data-active='true'] {
        color: #000;
        border-bottom-color: #000;
    }
`
const LogoContainer=styled(Link)`
    
`

interface headerface {
    isLogined? : boolean
}
export default function Header({isLogined}:headerface) {
    const [next, setNext] = useState<'Study' | 'Mentoring' | (null) >(null)
    return(
        <HeaderContainer>
            <LogoContainer to='/' reloadDocument>
                <LogoImg src={Logo}/>
            </LogoContainer>
            
            {isLogined ? (
                <Container>
                    <Pagejuje>
                        <TextContainer 
                        data-active = {next==='Study'}
                        onClick={()=>setNext('Study')}>
                            <p>교내 스터디</p>
                        </TextContainer>
                        <TextContainer data-active = {next==='Mentoring'}
                        onClick={()=>setNext('Mentoring')}>
                            <p>멘토링</p>
                        </TextContainer>
                    </Pagejuje>
                    <ProfilHeader>
                        <MessageContainer>
                            <Message src={MessageImg}/>
                        </MessageContainer>
                        <Profil src={ProfilImg}/>
                    </ProfilHeader>
                </Container>
            ) : (
                <SignupinContainer>
                    <LoginText to='/login'>로그인</LoginText>
                    <Signup to='/signup'>회원가입</Signup>
                </SignupinContainer>
            )}
        </HeaderContainer>
    )
}
