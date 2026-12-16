import {Flex, Text, Link, List, ListItem, Button, Container, Box, Heading, Image, useColorModeValue} from "@chakra-ui/react"
import Section from'../components/section'
import Paragraph from '../components/paragraph'
import { ChevronRightIcon } from "@chakra-ui/icons"
import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import { BioSection, BioTitle } from '../components/bio'
import { IoLogoTwitter, IoLogoInstagram, IoLogoGithub, IoLogoLinkedin, IoSend, IoLogoGoogle } from 'react-icons/io5'

const linkStyle = {
  color: 'purple.300',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  _hover: { color: 'purple.200' }
}

const Page = () => {

    const bgColor = useColorModeValue('#be864e', '#5a189a');
    const iconColor = useColorModeValue('black', 'white');

    return(
        <Layout>
        <Container>
            <Box borderRadius="lg" bg={useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')} p={3} align="center" marginTop={5} marginBottom={5}>
                welcome to my site &#128511;
            </Box>

            <Flex alignItems="center" flexDirection={{base: "column", md: "row"}}>
                <Box flexGrow={1}>
                    <Heading as="h2" variant="page-title">
                        Sean 진기 Kim
                    </Heading>
                    <p>Software Engineer</p>
                </Box>
                <Box flexShrink={0} ml={{md: 6}} align="center">
                    <Image 
                    borderColor="whiteAlpha.800" 
                    borderWidth={2} 
                    borderStyle="solid" 
                    maxWidth="100px" 
                    display="inline-block" 
                    borderRadius="full" 
                    src="/images/prof_pic.png" 
                    alt="Profile img"/>
                </Box>
            </Flex>

            <Section delay={.5}>
            <Heading as="h3" variant="section-title">
                Work
            </Heading>
            <Paragraph>Hello I'm Sean! I'm an engineer based in New York City. 
            </Paragraph>
            <br></br>
                        
            <Paragraph>
            I hold an M.S. in Computer Science alongside a B.S. in Computer Science and Business Administration from the University of Southern California.
            </Paragraph>
            <br></br>
                        
            <Paragraph>
              Most recently, I worked on Vanta's{" "}
              <Link
                href="https://help.vanta.com/en/articles/12976744-adaptive-scoping-creating-and-configuring-business-units-and-segments"
                isExternal
                {...linkStyle}
              >
                Scoping and Segmentation platform
              </Link>
              , building tagging systems to enable enterprise compliance.
              Prior to that, I was at The Trade Desk, working on its{" "}
              <Link
                href="https://www.thetradedesk.com/our-demand-side-platform"
                isExternal
                {...linkStyle}
              >
                real-time bidding system
              </Link>
              .
            </Paragraph>
            <br></br>

            <Paragraph>
            When not designing, developing or breaking something(s), you might find me reading in my hammock, working on my tennis game, or snowboarding. 
            </Paragraph>

            <Box align="center" my={4}>
                <NextLink href="/works">
                    <Button rightIcon={<ChevronRightIcon />} 
                        bg={bgColor}
                        color={iconColor}
                        >
                        My portfolio
                        </Button>
                </NextLink>
            </Box>   
            </Section>
        <Section delay={.5}>
            <Heading as="h3" variant="section-title">
                Bio
            </Heading>

            <BioSection>
                <Flex justifyContent="space-between" alignItems="center">
                <BioTitle>
                    <Link href="/works/vanta">
                        <Button 
                            variant="ghost"    
                            color={iconColor}
                            _hover={{color: bgColor}}
                        >
                            Vanta
                        </Button>
                    </Link>
                </BioTitle>
                </Flex>
            </BioSection>

            <BioSection>
                <Flex justifyContent="space-between" alignItems="center">
                <BioTitle>
                    <Link href="/works/ttd">
                        <Button 
                            variant="ghost"    
                            color={iconColor}
                            _hover={{color: bgColor}}
                        >
                            The Trade Desk
                        </Button>
                    </Link>
                </BioTitle>
                </Flex>
            </BioSection>

            <BioSection>
                <Flex justifyContent="space-between" alignItems="center">
                <BioTitle>
                    <Link href="/works/floqast">
                        <Button 
                            variant="ghost"    
                            color={iconColor}
                            _hover={{color: bgColor}}
                        >
                            FloQast
                        </Button>
                    </Link>
                </BioTitle>
                </Flex>
            </BioSection>
            
            <BioSection>
                <Flex justifyContent="space-between" alignItems="center">
                <BioTitle>
                    <Link href="/works/interactionlab">
                        <Button 
                            variant="ghost"    
                            color={iconColor}
                            _hover={{color: bgColor}}
                        >
                            The Interaction Lab
                        </Button>
                    </Link>
                </BioTitle>
                </Flex>
            </BioSection>

            <BioSection>
                <Flex justifyContent="space-between" alignItems="center">
                <BioTitle>
                        <Link href="/works/novus">
                        <Button 
                            variant="ghost"    
                            color={iconColor}
                            _hover={{color: bgColor}}
                        >
                            Novus Labs
                        </Button>
                        </Link>
                    </BioTitle>
                </Flex>
                
            </BioSection>
            
            
            
        </Section>

        <Section delay={.5}>
            <Heading as="h3" variant="section-title">
                Online Presence
            </Heading>
            <List>
                <ListItem>
                    <Link href="https://github.com/seangekim" target="_blank">
                    <Button
                        variant="ghost"
                        // colorScheme="teal"
                      
                        color={iconColor}
                        leftIcon={<IoLogoGithub />}
                        _hover={{color: bgColor}}
                    >
                        github
                    </Button>
                    </Link>
                </ListItem>
                <ListItem>
                    <Link href="https://www.linkedin.com/in/seangekim/" target="_blank">
                    <Button
                        variant="ghost"
                        // colorScheme="teal"
                        
                        color={iconColor}
                        leftIcon={<IoLogoLinkedin />}
                        _hover={{color: bgColor}}
                        
                    >
                        linkedin
                    </Button>
                    </Link>
                </ListItem>
                <ListItem>
                    <Link href="mailto:seangkim.dev@gmail.com" target="_blank">
                    <Button
                        variant="ghost"
                        // colorScheme="teal"
                       
                        color={iconColor}
                        leftIcon={<IoSend />}
                        _hover={{color: bgColor}}
                    >
                        seangkim.dev@gmail.com
                    </Button>
                    </Link>
                </ListItem>
                <ListItem>
                    <Link href="https://docs.google.com/document/d/1oe-ccO3LNIOLFRJ5v0m-e0u_hUiqinHtLekKCDMXzNw/edit" target="_blank">
                    <Button
                        variant="ghost"
                        // colorScheme="teal"
                        
                        color={iconColor}
                        leftIcon={<IoLogoGoogle />}
                        _hover={{color: bgColor}}
                        
                    >
                        resume
                    </Button>
                    </Link>
                </ListItem>
          </List>
       

        </Section>
        </Container>
        </Layout>

        
    )
}

export default Page
