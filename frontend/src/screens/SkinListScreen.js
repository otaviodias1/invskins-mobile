import React, { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    RefreshControl,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { api } from '../services/api';

const formatoPreco = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function SkinListScreen({ navigation }) {
    const [skins, setSkins] = useState([]);
    const [busca, setBusca] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [mensagemErro, setMensagemErro] = useState('');

    const carregarSkins = useCallback(async () => {
        setCarregando(true);
        setMensagemErro('');
        try {
            const { data } = await api.get('/skins/buscar', { params: { nome: '' } });
            setSkins(data);
        } catch {
            setMensagemErro('Não foi possível carregar as skins.');
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarSkins();
    }, [carregarSkins]);

    const termo = busca.trim().toLowerCase();
    const skinsFiltradas = skins.filter((skin) => skin.nome.toLowerCase().includes(termo));

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.inputBusca}
                accessibilityLabel="Buscar skins por nome"
                placeholder="Buscar por nome..."
                placeholderTextColor="#71717A"
                value={busca}
                onChangeText={setBusca}
            />

            {mensagemErro ? (
                <View style={styles.bannerErro}>
                    <Text style={styles.erro}>{mensagemErro}</Text>
                    <Pressable accessibilityRole="button" onPress={carregarSkins}>
                        <Text style={styles.tentarNovamente}>Tentar novamente</Text>
                    </Pressable>
                </View>
            ) : null}

            <FlatList
                data={skinsFiltradas}
                keyExtractor={(skin) => skin.externalId}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        {item.imagem ? (
                            <Image source={{ uri: item.imagem }} style={styles.imagem} resizeMode="contain" />
                        ) : null}
                        <View style={styles.info}>
                            <Text style={styles.nome}>{item.nome}</Text>
                            {item.arma ? <Text style={styles.detalhe}>{item.arma}</Text> : null}
                            {item.raridade ? <Text style={styles.detalhe}>{item.raridade}</Text> : null}
                            {item.preco != null ? (
                                <Text style={styles.preco}>{formatoPreco.format(item.preco)}</Text>
                            ) : null}
                            <Pressable
                                style={styles.botaoAdicionar}
                                accessibilityRole="button"
                                accessibilityLabel={`Adicionar ${item.nome} ao inventário`}
                                onPress={() => navigation.navigate('AdicionarSkin', {
                                    skinExternalId: item.externalId,
                                    nome: item.nome,
                                })}
                            >
                                <Text style={styles.textoBotao}>Adicionar</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.lista}
                ListEmptyComponent={
                    carregando ? (
                        <ActivityIndicator size="large" color="#2563EB" />
                    ) : mensagemErro ? null : (
                        <Text style={styles.listaVazia}>Nenhuma skin encontrada.</Text>
                    )
                }
                refreshControl={
                    <RefreshControl refreshing={carregando && skins.length > 0} onRefresh={carregarSkins} />
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121214',
        padding: 16,
    },
    inputBusca: {
        backgroundColor: '#1E1E24',
        color: '#FFFFFF',
        borderColor: '#27272A',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 12,
    },
    lista: {
        flexGrow: 1,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#1E1E24',
        borderRadius: 8,
        padding: 14,
        marginBottom: 10,
    },
    imagem: {
        width: 84,
        height: 64,
    },
    info: {
        flex: 1,
        gap: 4,
    },
    nome: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    detalhe: {
        color: '#A1A1AA',
    },
    preco: {
        color: '#34D399',
        fontWeight: '600',
    },
    botaoAdicionar: {
        alignSelf: 'flex-start',
        backgroundColor: '#2563EB',
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginTop: 4,
    },
    textoBotao: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    bannerErro: {
        backgroundColor: '#7F1D1D',
        borderRadius: 8,
        padding: 10,
        marginBottom: 12,
    },
    erro: {
        color: '#FECACA',
    },
    tentarNovamente: {
        color: '#FFFFFF',
        fontWeight: '600',
        marginTop: 8,
    },
    listaVazia: {
        color: '#A1A1AA',
        textAlign: 'center',
        marginTop: 16,
    },
});
