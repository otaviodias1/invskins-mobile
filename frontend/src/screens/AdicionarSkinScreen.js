import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';

export default function AdicionarSkinScreen({ route, navigation }) {
    const { skinExternalId, nome } = route.params;
    const [inventarios, setInventarios] = useState([]);
    const [inventarioId, setInventarioId] = useState(null);
    const [quantidade, setQuantidade] = useState('1');
    const [carregando, setCarregando] = useState(true);
    const [falhaNaLista, setFalhaNaLista] = useState(false);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState('');

    const carregarInventarios = useCallback(async () => {
        setCarregando(true);
        setFalhaNaLista(false);
        try {
            const { data } = await api.get('/inventarios');
            setInventarios(data);
            setInventarioId((id) => data.some((inventario) => inventario.id === id) ? id : null);
        } catch {
            setFalhaNaLista(true);
        } finally {
            setCarregando(false);
        }
    }, []);

    useFocusEffect(useCallback(() => {
        carregarInventarios();
    }, [carregarInventarios]));

    async function adicionarSkin() {
        if (salvando || inventarioId === null) return;

        const textoQuantidade = quantidade.trim();
        const qtd = Number(textoQuantidade);
        if (!/^\d+$/.test(textoQuantidade) || qtd < 1 || qtd > 2147483647) {
            setErro('Informe uma quantidade inteira entre 1 e 2.147.483.647.');
            return;
        }

        setErro('');
        setSalvando(true);
        try {
            await api.post(`/inventarios/${inventarioId}/itens`, null, {
                params: { skinExternalId, quantidade: qtd },
            });
            navigation.popTo('InventarioList', { mensagemSucesso: 'Skin adicionada ao inventário com sucesso!' });
        } catch (falha) {
            if (falha.response?.status === 404) {
                setErro('Inventário ou skin não encontrado.');
            } else if (typeof falha.response?.data === 'string' && falha.response.data.trim()) {
                setErro(falha.response.data);
            } else {
                setErro('Não foi possível confirmar a adição. Confira o inventário antes de tentar novamente.');
            }
        } finally {
            setSalvando(false);
        }
    }

    const bloquearEnvio = carregando || falhaNaLista || salvando || inventarioId === null;

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>{nome}</Text>
            <Text style={styles.label}>Quantidade</Text>
            <TextInput
                style={styles.input}
                accessibilityLabel="Quantidade"
                keyboardType="number-pad"
                maxLength={10}
                editable={!salvando}
                value={quantidade}
                onChangeText={setQuantidade}
            />
            <Text style={styles.label}>Escolha o inventário</Text>

            {carregando ? (
                <ActivityIndicator size="large" color="#2563EB" />
            ) : falhaNaLista ? (
                <TouchableOpacity accessibilityRole="button" onPress={carregarInventarios}>
                    <Text style={styles.erro}>Não foi possível carregar os inventários. Tentar novamente.</Text>
                </TouchableOpacity>
            ) : (
                <FlatList
                    data={inventarios}
                    keyExtractor={(item) => String(item.id)}
                    extraData={inventarioId}
                    keyboardShouldPersistTaps="handled"
                    ListEmptyComponent={<Text style={styles.detalhe}>Crie um inventário para adicionar esta skin.</Text>}
                    renderItem={({ item }) => {
                        const selecionado = item.id === inventarioId;
                        return (
                            <TouchableOpacity
                                accessibilityRole="radio"
                                accessibilityState={{ checked: selecionado, disabled: salvando }}
                                disabled={salvando}
                                style={[styles.inventario, selecionado && styles.inventarioSelecionado]}
                                onPress={() => setInventarioId(item.id)}
                            >
                                <Text style={styles.nomeInventario}>{item.nome}</Text>
                                {item.descricao ? <Text style={styles.detalhe}>{item.descricao}</Text> : null}
                            </TouchableOpacity>
                        );
                    }}
                />
            )}

            {erro ? <Text accessibilityRole="alert" style={styles.erro}>{erro}</Text> : null}
            <TouchableOpacity
                accessibilityRole="button"
                style={[styles.botao, bloquearEnvio && styles.botaoDesabilitado]}
                disabled={bloquearEnvio}
                onPress={adicionarSkin}
            >
                <Text style={styles.textoBotao}>{salvando ? 'Adicionando...' : 'Adicionar ao inventário'}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121214', padding: 16 },
    titulo: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
    label: { color: '#E4E4E7', fontWeight: '600', marginBottom: 8 },
    input: {
        backgroundColor: '#1E1E24',
        color: '#FFFFFF',
        borderColor: '#27272A',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 16,
    },
    inventario: {
        backgroundColor: '#1E1E24',
        borderColor: '#27272A',
        borderWidth: 2,
        borderRadius: 8,
        padding: 12,
        marginBottom: 8,
    },
    inventarioSelecionado: { borderColor: '#2563EB' },
    nomeInventario: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
    detalhe: { color: '#A1A1AA', marginTop: 4 },
    erro: { color: '#FECACA', backgroundColor: '#7F1D1D', borderRadius: 8, padding: 10, marginTop: 8 },
    botao: { backgroundColor: '#2563EB', borderRadius: 8, padding: 12, alignItems: 'center', marginTop: 12 },
    botaoDesabilitado: { opacity: 0.6 },
    textoBotao: { color: '#FFFFFF', fontWeight: '600' },
});
