import { useState } from 'react'
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Text,
  Heading,
  Badge,
  Button,
  Table,
  Theme,
  CardRoot,
  CardBody,
  Separator,
  VStack,
  HStack,
  Spacer,
  Container,
  StatRoot,
  StatLabel,
  StatValueText,
  StatHelpText,
  StatUpIndicator,
  StatDownIndicator,
} from '@chakra-ui/react'
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import { stats, revenueData, userGrowthData, orders, activities } from './data'

const statusColorMap: Record<string, string> = {
  Completed: 'green',
  Pending: 'yellow',
  Cancelled: 'red',
  Processing: 'blue',
}

function App() {
  const [isDark, setIsDark] = useState(false)

  return (
    <Theme appearance={isDark ? 'dark' : 'light'}>
      <Box minH="100vh" bg="bg" color="fg">
        {/* Top Nav */}
        <Box bg="bg.subtle" borderBottomWidth="1px" borderColor="border" px={6} py={4}>
          <Flex align="center" maxW="1400px" mx="auto">
            <Heading size="lg">Dashboard</Heading>
            <Badge ml={3} colorPalette="purple" variant="solid">Chakra UI</Badge>
            <Spacer />
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </Flex>
        </Box>

        <Container maxW="1400px" py={6}>
          {/* Stat Cards */}
          <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} gap={6} mb={8}>
            {stats.map((stat) => (
              <GridItem key={stat.title}>
                <CardRoot>
                  <CardBody>
                    <StatRoot>
                      <StatLabel>{stat.title}</StatLabel>
                      <StatValueText>{stat.value}</StatValueText>
                      <StatHelpText>
                        {stat.changeType === 'positive' ? (
                          <StatUpIndicator />
                        ) : (
                          <StatDownIndicator />
                        )}
                        {stat.change}
                      </StatHelpText>
                    </StatRoot>
                  </CardBody>
                </CardRoot>
              </GridItem>
            ))}
          </Grid>

          {/* Charts */}
          <Grid templateColumns={{ base: '1fr', lg: 'repeat(2, 1fr)' }} gap={6} mb={8}>
            <GridItem>
              <CardRoot>
                <CardBody>
                  <Heading size="md" mb={4}>Monthly Revenue</Heading>
                  <Box h="300px">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" fill="#805AD5" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </CardBody>
              </CardRoot>
            </GridItem>
            <GridItem>
              <CardRoot>
                <CardBody>
                  <Heading size="md" mb={4}>User Growth</Heading>
                  <Box h="300px">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={userGrowthData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="value" stroke="#38A169" strokeWidth={2} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </CardBody>
              </CardRoot>
            </GridItem>
          </Grid>

          {/* Orders Table and Activity */}
          <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6} mb={8}>
            <GridItem>
              <CardRoot>
                <CardBody>
                  <Heading size="md" mb={4}>Recent Orders</Heading>
                  <Box overflowX="auto">
                    <Table.Root size="sm">
                      <Table.Header>
                        <Table.Row>
                          <Table.ColumnHeader>Order ID</Table.ColumnHeader>
                          <Table.ColumnHeader>Customer</Table.ColumnHeader>
                          <Table.ColumnHeader>Amount</Table.ColumnHeader>
                          <Table.ColumnHeader>Status</Table.ColumnHeader>
                          <Table.ColumnHeader>Date</Table.ColumnHeader>
                        </Table.Row>
                      </Table.Header>
                      <Table.Body>
                        {orders.map((order) => (
                          <Table.Row key={order.id}>
                            <Table.Cell fontWeight="medium">{order.id}</Table.Cell>
                            <Table.Cell>{order.customer}</Table.Cell>
                            <Table.Cell>${order.amount.toFixed(2)}</Table.Cell>
                            <Table.Cell>
                              <Badge colorPalette={statusColorMap[order.status]} variant="subtle">
                                {order.status}
                              </Badge>
                            </Table.Cell>
                            <Table.Cell>{order.date}</Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table.Root>
                  </Box>
                </CardBody>
              </CardRoot>
            </GridItem>
            <GridItem>
              <CardRoot>
                <CardBody>
                  <Heading size="md" mb={4}>Recent Activity</Heading>
                  <VStack align="stretch" gap={3}>
                    {activities.map((activity) => (
                      <Box key={activity.id}>
                        <HStack>
                          <Box w="8px" h="8px" borderRadius="full" bg="purple.500" flexShrink={0} mt={1} />
                          <Box>
                            <Text fontWeight="medium" fontSize="sm">{activity.action}</Text>
                            <Text fontSize="xs" color="fg.muted">{activity.user} - {activity.time}</Text>
                          </Box>
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                </CardBody>
              </CardRoot>
            </GridItem>
          </Grid>

          {/* Tech Details Footer */}
          <Separator mb={6} />
          <CardRoot mb={6}>
            <CardBody>
              <Heading size="sm" mb={3}>Tech Stack Details</Heading>
              <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={4}>
                <Box>
                  <Text fontWeight="bold" fontSize="sm">UI Library</Text>
                  <Text fontSize="sm" color="fg.muted">Chakra UI</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" fontSize="sm">Styling</Text>
                  <Text fontSize="sm" color="fg.muted">Emotion-based styling</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" fontSize="sm">Theme Mechanism</Text>
                  <Text fontSize="sm" color="fg.muted">ColorModeProvider theme mechanism</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold" fontSize="sm">Charts</Text>
                  <Text fontSize="sm" color="fg.muted">Recharts</Text>
                </Box>
                <Box gridColumn={{ md: 'span 2' }}>
                  <Text fontWeight="bold" fontSize="sm">Description</Text>
                  <Text fontSize="sm" color="fg.muted">
                    Accessible component library with a focus on developer experience and composability
                  </Text>
                </Box>
              </Grid>
            </CardBody>
          </CardRoot>
        </Container>
      </Box>
    </Theme>
  )
}

export default App
