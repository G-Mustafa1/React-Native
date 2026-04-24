// import { View, Text } from 'react-native'
// import { Link } from 'expo-router'

// export default function Index() {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text style={{ fontSize: 20 }}>Index</Text>

//       <Link href="/about" style={{ marginTop: 20, fontSize: 18, color: 'blue' }}>
//         Go to About
//       </Link>
//     </View>
//   )
// }

import { Redirect } from 'expo-router'

export default function Index() {
  return <Redirect href="/(tabs)" />
}
