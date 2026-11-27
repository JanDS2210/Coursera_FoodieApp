import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";

export default function FavoriteScreen() {
  const navigation = useNavigation();

  const favoriteRecipesList =
    useSelector((state) => state.favorites.favoriterecipes) || [];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.recipeCard}
      onPress={() =>
        navigation.navigate("RecipeDetail", {
          recipe: item,
        })
      }
    >
      <Image
        source={{ uri: item.recipeImage }}
        style={styles.recipeImage}
        resizeMode="cover"
      />

      <Text style={styles.recipeName} numberOfLines={1}>
        {item.recipeName?.length > 20
          ? item.recipeName.substring(0, 20) + "..."
          : item.recipeName}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View testID="favoriteRecipes">
        <Text style={styles.heading}>My Favorite Recipes</Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Go back</Text>
      </TouchableOpacity>

      {favoriteRecipesList.length === 0 ? (
        <Text style={styles.emptyText}>No favorite recipes yet!</Text>
      ) : (
        <FlatList
          data={favoriteRecipesList}
          contentContainerStyle={styles.listContainer}
          numColumns={2}
          keyExtractor={(item, index) =>
            item.recipeId?.toString() || index.toString()
          }
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: hp(3),
  },

  heading: {
    fontSize: hp(2.8),
    fontWeight: "bold",
    color: "#333333",
    marginHorizontal: wp(5),
    marginBottom: hp(2),
  },

  backButton: {
    backgroundColor: "#F59E0B",
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(5),
    borderRadius: 20,
    alignSelf: "flex-start",
    marginHorizontal: wp(5),
    marginBottom: hp(2),
  },

  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  emptyText: {
    fontSize: hp(2),
    color: "#777777",
    textAlign: "center",
    marginTop: hp(5),
  },

  listContainer: {
    paddingHorizontal: wp(4),
    paddingBottom: hp(3),
  },

  recipeCard: {
    width: "48%",
    marginHorizontal: "1%",
    marginBottom: hp(2),
  },

  recipeImage: {
    width: "100%",
    height: hp(18),
    borderRadius: 20,
    backgroundColor: "#EEEEEE",
  },

  recipeName: {
    fontSize: hp(1.7),
    fontWeight: "600",
    color: "#444444",
    marginTop: hp(1),
    marginLeft: wp(1),
  },
});
