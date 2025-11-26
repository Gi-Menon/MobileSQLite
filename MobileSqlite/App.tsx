import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, Text, TextInput, View, Button } from 'react-native';
import { openDatabase, createTable, InserirDados, exibirUsuarios, DeletarDados, AtualizarDados } from './Banco/Config';

export default function App() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [db, setDb] = useState(null);
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  async function initializeDatabase() {
    const db = await openDatabase();
    if (db) await createTable(db);
    setDb(db);

    if (db) {
      const resultado = await exibirUsuarios(db);
      setUsers(resultado);
    }
  }

  useEffect(() => {
    initializeDatabase();
  }, []);

  async function handleSubmit() {
    if (db) {
      if (editingId === null) {
        await InserirDados(nome, email, db);
      } else {
        await AtualizarDados(editingId, nome, email, db);
        setEditingId(null);
      }

      const resultado = await exibirUsuarios(db);
      setUsers(resultado);
    }

    setNome('');
    setEmail('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>E-mail:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu e-mail"
        value={email}
        onChangeText={setEmail}
      />
      <View style={styles.listItem}>
        <Button title={editingId ? 'Salvar edição' : 'Cadastrar'} 
        color="purple"
        onPress={handleSubmit} />
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.ID_US?.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.itemTitle}>{item.NOME_US}</Text>
            <Text style={styles.itemEmail}>{item.EMAIL_US}</Text>

            <View style={styles.row}>
              <Button
                title="Editar"
                color="purple"
                onPress={() => {
                  setNome(item.NOME_US);
                  setEmail(item.EMAIL_US);
                  setEditingId(item.ID_US);
                }}
              />

              <View style={{ width: 10 }} />

              <Button
                title="Excluir"
                color="black"
                onPress={async () => {
                  if (db) {
                    await DeletarDados(item.ID_US, db);
                    const resultado = await exibirUsuarios(db);
                    setUsers(resultado);
                  }
                }}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8e77a5a6',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 40,
  },
  label: {
    height: 22,
    width: '80%',
    marginTop: 10,
    paddingLeft: 10,
    borderRadius: 5,
    color:'white',
  },
  input: {
    height: 40,
    borderColor: 'white',
    borderWidth: 1,
    width: '80%',
    marginTop: 10,
    paddingLeft: 10,
    borderRadius: 5,
    color:'white',
  },
  listItem: {
    padding: 20,
    borderBottomWidth: 3,
    borderBottomColor: '#ddd',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color:'white',
  },
  itemEmail: {
    color: '#e7e4e4ff',
  },
  row: {
    flexDirection: 'row',
    marginTop: 10,
  },
});