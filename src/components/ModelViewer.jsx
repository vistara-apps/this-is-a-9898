import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box } from '@react-three/drei'

const ModelViewer = ({ parameters, config }) => {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5
    }
  })

  return (
    <group>
      <Box
        ref={meshRef}
        args={[parameters.width, parameters.height, parameters.depth]}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color={parameters.color}
          roughness={parameters.roughness}
          metalness={parameters.metalness}
        />
      </Box>
    </group>
  )
}

export default ModelViewer