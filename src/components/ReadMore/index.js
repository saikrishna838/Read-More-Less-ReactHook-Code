import {useState} from 'react'
import {
  AppContainer,
  Image,
  Heading,
  Intro,
  Description,
  Button,
} from './styledComponents'

const ReadMore = ({reactHooksDescription}) => {
  const [isReadMore, setIsReadMore] = useState(false)

  const toggleReadMore = () => {
    setIsReadMore(prevState => !prevState)
  }

  const displayText = isReadMore
    ? reactHooksDescription
    : reactHooksDescription.slice(0, 170)

  return (
    <AppContainer>
      <Image
        src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
        alt="react hooks"
      />
      <Heading>React Hooks</Heading>
      <Intro>Hooks are a new addition to React</Intro>
      <Description>{displayText}</Description>
      <Button type="button" onClick={toggleReadMore}>
        {isReadMore ? 'Read Less' : 'Read More'}
      </Button>
    </AppContainer>
  )
}

export default ReadMore
