import styled from 'styled-components'

export const AppContainer = styled.div`
  background-color: #ffffff;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
`

export const Image = styled.img`
  width: 300px;
  margin-bottom: 20px;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  font-size: 28px;
  color: #1e293b;
  margin-bottom: 10px;
`

export const Intro = styled.p`
  font-size: 18px;
  color: #334155;
  margin-bottom: 20px;
`

export const Description = styled.p`
  font-size: 16px;
  color: #334155;
  margin-bottom: 20px;
  text-align: center;
`

export const Button = styled.button`
  background-color: #1f81ff;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  cursor: pointer;
`
