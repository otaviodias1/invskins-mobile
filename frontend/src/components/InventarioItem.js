import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function InventarioItem({
                                           item,
                                           onEdit,
                                           onDelete,
                                           onChangeItemQuantity,
                                           onRemoveItem,
                                       }) {
    const [expandido, setExpandido] = useState(false);
    const itens = item.itens || [];

    return (
        <View style={styles.card}>
            <View style={styles.topoRow}>
                <View style={styles.info}>
                    <Text style={styles.nome}>{item.nome}</Text>
                    {item.descricao ? (
                        <Text style={styles.descricao}>{item.descricao}</Text>
                    ) : null}
                    <Text style={styles.valor}>
                        Valor total: R$ {Number(item.valorTotal || 0).toFixed(2)}
                    </Text>
                </View>

                <View style={styles.acoesRow}>
                    <TouchableOpacity style={styles.botaoEditar} onPress={() => onEdit(item)}>
                        <Text style={styles.textoBotao}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.botaoExcluir} onPress={() => onDelete(item)}>
                        <Text style={styles.textoBotao}>Excluir</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity
                style={styles.toggleSkins}
                onPress={() => setExpandido((prev) => !prev)}
            >
                <Text style={styles.textoToggle}>
                    {expandido ? 'Ocultar skins' : 'Ver skins'}
                </Text>
            </TouchableOpacity>

            {expandido ? (
                <View style={styles.listaSkins}>
                    {itens.length === 0 ? (
                        <Text style={styles.semSkins}>Este inventário ainda não tem skins.</Text>
                    ) : (
                        itens.map((invItem) => (
                            <View key={invItem.id} style={styles.skinRow}>
                                <View style={styles.skinInfo}>
                                    {invItem.skin?.imagem ? (
                                        <Image
                                            source={{ uri: invItem.skin.imagem }}
                                            style={styles.skinImagem}
                                            resizeMode="contain"
                                        />
                                    ) : null}
                                    <Text style={styles.skinNome} numberOfLines={1}>
                                        {invItem.skin?.nome || 'Skin'}
                                    </Text>
                                </View>

                                <View style={styles.skinControles}>
                                    <TouchableOpacity
                                        style={styles.botaoQtd}
                                        onPress={() =>
                                            onChangeItemQuantity?.(
                                                item.id,
                                                invItem,
                                                invItem.quantidade - 1
                                            )
                                        }
                                    >
                                        <Text style={styles.textoQtd}>-</Text>
                                    </TouchableOpacity>

                                    <Text style={styles.quantidadeTexto}>{invItem.quantidade}×</Text>

                                    <TouchableOpacity
                                        style={styles.botaoQtd}
                                        onPress={() =>
                                            onChangeItemQuantity?.(
                                                item.id,
                                                invItem,
                                                invItem.quantidade + 1
                                            )
                                        }
                                    >
                                        <Text style={styles.textoQtd}>+</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        style={styles.botaoRemoverSkin}
                                        onPress={() => onRemoveItem?.(item.id, invItem)}
                                    >
                                        <Text style={styles.textoRemoverSkin}>×</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))
                    )}
                </View>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1E1E24',
        borderRadius: 10,
        padding: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#27272A',
    },
    topoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 10,
    },
    info: {
        flex: 1,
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
        color: '#10B981',
        fontSize: 13,
        fontWeight: '600',
        marginTop: 8,
    },
    acoesRow: {
        flexDirection: 'row',
        gap: 8,
    },
    botaoEditar: {
        backgroundColor: '#2563EB',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    botaoExcluir: {
        backgroundColor: '#DC2626',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '600',
    },
    toggleSkins: {
        marginTop: 12,
        alignSelf: 'flex-start',
    },
    textoToggle: {
        color: '#60A5FA',
        fontSize: 13,
        fontWeight: '600',
    },
    listaSkins: {
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: '#27272A',
        paddingTop: 10,
        gap: 8,
    },
    semSkins: {
        color: '#A1A1AA',
        fontSize: 13,
    },
    skinRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    skinInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 10,
    },
    skinImagem: {
        width: 44,
        height: 32,
    },
    skinNome: {
        color: '#E4E4E7',
        fontSize: 13,
        flex: 1,
    },
    skinControles: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    botaoQtd: {
        backgroundColor: '#27272A',
        width: 26,
        height: 26,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textoQtd: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    quantidadeTexto: {
        color: '#A1A1AA',
        fontSize: 13,
        minWidth: 24,
        textAlign: 'center',
    },
    botaoRemoverSkin: {
        backgroundColor: '#7F1D1D',
        width: 26,
        height: 26,
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 4,
    },
    textoRemoverSkin: {
        color: '#FECACA',
        fontSize: 15,
        fontWeight: 'bold',
    },
});