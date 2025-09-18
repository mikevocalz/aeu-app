'use client'
import { Text, View } from 'react-native'
import { useParams, useRouter } from 'solito/navigation'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card'

const useUserParams = useParams<{ userId: string }>

export default function UserDetailScreen() {
  const { userId } = useUserParams()
  const router = useRouter()

  return (
    <View className="flex-1 items-center  bg-orange-400">
      <Text onPress={() => router.back()} className="text-white mb-6">
        Hi {userId}, click me to go back
      </Text>

     <Card className="w-1/2 bg-red-400 flex">
  <CardHeader className=" bg-blue-500 w-full flex-1">
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <Text>Card Content</Text>
  </CardContent>
  <CardFooter>
    <Text>Card Footer</Text>
  </CardFooter>
</Card>
    </View>
  )
}
