import React, { useState } from 'react';
import { Image, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function InventarioItem({ item, onEdit, onDelete }) {
    const [expandido, setExpandido] = useState(false);
    const itens = item.itens ?? [];
    const valorFormatado = Number(item.valorTotal || 0).toFixed(2);

    return (
        <View style={styles.card}>
            <View style={styles.resumo}>
                <View style={styles.info}>
                    <Text style={styles.nome}>{item.nome}</Text>
                    {item.descricao ? (
                        <Text style={styles.descricao}>{item.descricao}</Text>
                    ) : null}
                    <Text style={styles.valor}>Valor total: R$ {valorFormatado}</Text>
                </View>

                <View style={styles.acoes}>
                    <TouchableOpacity style={styles.botaoEditar} onPress={() => onEdit(item)}>
                        <Text style={styles.textoBotao}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.botaoExcluir} onPress={() => onDelete(item)}>
                        <Text style={styles.textoBotao}>Excluir</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity
                style={styles.botaoSkins}
                accessibilityRole="button"
                accessibilityState={{ expanded: expandido }}
                onPress={() => setExpandido((anterior) => !anterior)}
            >
                <Text style={styles.textoSkins}>{expandido ? 'Ocultar skins' : 'Ver skins'}</Text>
            </TouchableOpacity>

            {expandido && (
                <View style={styles.listaSkins}>
                    {itens.length === 0 && (
                        <Text style={styles.descricao}>Este inventário ainda não tem skins.</Text>
                    )}
                    {itens.map(({ id, skin, quantidade }) => (
                        <View key={id} style={styles.linhaSkin}>
                            {skin.imagem ? (
                                <Image source={{ uri: skin.imagem }} style={styles.imagemSkin} resizeMode="contain" />
                            ) : null}
                            <Text style={styles.nomeSkin}>{skin.nome}</Text>
                            <Text style={styles.quantidadeSkin}>{quantidade}×</Text>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1E1E24',
        borderRadius: 8,
        padding: 14,
        marginBottom: 10,
    },
    resumo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    info: {
        flex: 1,
        paddingRight: 10,
    },
    nome: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    descricao: {
        color: '#A1A1AA',
        fontSize: 13,
        marginTop: 4,
    },
    valor: {
        color: '#34D399',
        fontSize: 13,
        fontWeight: '600',
        marginTop: 6,
    },
    acoes: {
        flexDirection: 'row',
        gap: 8,
    },
    botaoEditar: {
        backgroundColor: '#2563EB',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
    },
    botaoExcluir: {
        backgroundColor: '#DC2626',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    botaoSkins: {
        alignSelf: 'flex-start',
        paddingVertical: 8,
        marginTop: 6,
    },
    textoSkins: {
        color: '#93C5FD',
        fontSize: 14,
        fontWeight: '600',
    },
    listaSkins: {
        borderTopWidth: 1,
        borderTopColor: '#3F3F46',
        paddingTop: 8,
        gap: 8,
    },
    linhaSkin: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minHeight: 32,
    },
    imagemSkin: {
        width: 48,
        height: 36,
    },
    nomeSkin: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 14,
    },
    quantidadeSkin: {
        color: '#A1A1AA',
        fontWeight: '600',
    },
});
