import { useToken } from "@chakra-ui/react"

function MyComponent() {
  const [brand500, brand200] = useToken("colors", ["brand.500", "brand.200"])
  
  return (
    <div style={{ backgroundColor: brand500, color: brand200 }}>
      Custom div with brand colours
    </div>
  )
}

export default MyComponent