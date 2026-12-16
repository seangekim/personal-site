import {Container, Badge, Link, List, ListItem} from '@chakra-ui/react'
import {ExternalLinkIcon} from '@chakra-ui/icons'
import{ Title, Meta} from '../../components/work'
import P from "../../components/paragraph"
import Layout
from '../../components/layouts/article'

const Work = () =>{
    return (
        <Layout title="Vanta">
            <Container>
                <Title>
                    Vanta <Badge>2026</Badge>
                </Title>
        
                <ul>
                    <li>Worked on Scoping and Segmentation, building adaptive tagging systems for enterprise compliance.</li>
                    <li>Built an event-driven trigger system that queues compliance test runs when resources change scope, reducing test status pipelines from hours to minutes.</li>
                    <li>Shipped control scoping, a product feature enabling enterprises to apply compliance controls to relevant segments, across backend logic, permissions wiring, UI revamp, feature flagged rollout, and E2E testing.</li>
                    <li>Developed a rule builder for integration scoping, allowing users to create rules to scope out resources by attribute.</li>
                </ul>
                
                <List ml={4} my={4}>
                    <ListItem>  
                        <Meta>Role</Meta>
                        <span>Software Engineer</span>
                    </ListItem>
                    <ListItem>
                        <Meta>Team</Meta>
                        <span>Scope & Segmentation</span>
                    </ListItem>
                    <ListItem>
                        <Meta>Website</Meta>
                        <Link href="https://www.vanta.com/" target="_blank">
                            vanta.com <ExternalLinkIcon mx="2px"/>
                        </Link>
                    </ListItem>
                    <ListItem>
                        <Meta>Technologies</Meta>
                        <span>Typescript, GraphQL, React, Mongo, AWS, BullMQ, Datadog, Snowflake, Heap</span>
                    </ListItem>
                    
                    
                    

                </List>                
            </Container>
        </Layout>
    )
}
export default Work
export { getServerSideProps } from '../../components/chakra'
