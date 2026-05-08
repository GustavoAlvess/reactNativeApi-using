import { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
} from 'react-native';

export default function App() {
    const [cep, setCep] = useState('');
    const [endereco, setEndereco] = useState(null);
    const [loading, setLoading] = useState(false);

    async function buscarCep() {
        if (cep.length !== 8) {
            Alert.alert('CEP inválido', 'Digite exatamente 8 números.');
            return;
        }

        setEndereco(null);
        setLoading(true);

        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const dados = await resposta.json();

            if (dados.erro) {
                Alert.alert('CEP não encontrado');
                return;
            }

            setEndereco(dados);
        } catch (erro) {
            Alert.alert('Erro', 'Não foi possível conectar. Verifique sua internet.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>📍 Busca CEP</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite o CEP (apenas números)"
                value={cep}
                onChangeText={setCep}
                keyboardType="numeric"
                maxLength={8}
            />

            <TouchableOpacity style={styles.button} onPress={buscarCep}>
                <Text style={styles.buttonText}>Buscar</Text>
            </TouchableOpacity>

            {loading && (
                <ActivityIndicator size="large" color="#1565c0" style={{ marginTop: 24 }} />
            )}

            {endereco && (
                <View style={styles.resultado}>
                    <Text style={styles.item}>CEP: {endereco.cep}</Text>
                    <Text style={styles.item}>Rua: {endereco.logradouro}</Text>
                    <Text style={styles.item}>Bairro: {endereco.bairro}</Text>
                    <Text style={styles.item}>Cidade: {endereco.localidade}</Text>
                    <Text style={styles.item}>Estado: {endereco.uf}</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 20,
        backgroundColor: '#f0f4ff',
    },
    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 32,
        color: '#1565c0',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        fontSize: 18,
        backgroundColor: '#fff',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#1565C0',
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    resultado: {
        marginTop: 24,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    item: {
        fontSize: 16,
        color: '#0B3D91',
        marginBottom: 6,
    },
});
