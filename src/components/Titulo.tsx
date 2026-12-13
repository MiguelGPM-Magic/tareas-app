import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Titulo = () => {
  return (
    <View style={styles.cajaTitulo}>
      <Text style={styles.textoTitulo}>TUS TAREAS</Text>
    </View>
  )
}

export default Titulo

const styles = StyleSheet.create({
  cajaTitulo: {},
  textoTitulo: {}
  })