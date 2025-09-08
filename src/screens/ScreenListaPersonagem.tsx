import { View, StyleSheet, Text, Pressable, ActivityIndicator, RefreshControl, Image } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { SwipeListView } from "react-native-swipe-list-view";
import { useCallback } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCharacters } from "../services/characterService";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import CharacterRow, { Character } from "../components/CardPersonagem";

type Nav = ReturnType<typeof useNavigation>;

const CharacterListScreen = () => {
  const navigation = useNavigation<Nav>();
  const queryClient = useQueryClient();

  const {
    data: characters,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["characters"], // plural, cache da coleção
    queryFn: getCharacters,
  });

  useFocusEffect(
    useCallback(() => {
      queryClient.invalidateQueries({ queryKey: ["character"] });
    }, [queryClient])
  );

  if (isLoading) {
    return (
      <View style={estilos.loadingWrapper}>
        <ActivityIndicator size="large" color="#eb4435" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={estilos.loadingWrapper}>
        <Text>Erro ao carregar Personagens!</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={estilos.safeArea}>
        <Image
          source={require("../../assets/logo.png")}
          style={{
            width: 160,
            height: 150,
            alignSelf: "center",
            marginBottom: 10,
            marginTop: 20,
          }}
        />
        <Text style={{ textAlign: "center", fontSize: 18 }}>
          Escolha Algum personagem de Demon Slayer
        </Text>
        <SwipeListView
          style={estilos.listaPersonagens}
          data={characters}
          keyExtractor={(item: Character) => String(item.id)}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                navigation.navigate(
                  "CharacterDetails" as never,
                  { character: item } as never
                )
              }
            >
              <CharacterRow character={item} />
            </Pressable>
          )}
          ItemSeparatorComponent={() => <View style={estilos.divisorItem} />}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={refetch}
              colors={["#dbdbdb"]}
              tintColor="#dbdbdb"
            />
          }
          rightOpenValue={-75}
          disableRightSwipe
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default CharacterListScreen;

const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  divisorItem: {
    height: 1,
    backgroundColor: "#eee",
  },
  listaPersonagens: {
    marginVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  tituloPrincipal: {
    fontSize: 36,
    fontWeight: "bold",
  },
  loadingWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  acaoBotaoDireita: {
    alignItems: "center",
    justifyContent: "center",
    width: 75,
    height: "100%",
  },
  textoBotaoDireita: {
    color: "#FFF",
    fontWeight: "bold",
  },
});
