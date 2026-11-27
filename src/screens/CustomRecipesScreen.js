import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function CustomRecipesScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();

  const recipe = route.params?.recipe;

  const favoriteRecipes =
    useSelector((state) => state.favorites.favoriterecipes) || [];

  if (!recipe) {
    return (
      <View style={styles.emptyContainer}>
        <Text>No Recipe Details Available</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const recipeId = recipe.recipeId ?? recipe.idFood;

  const isFavorite = favoriteRecipes.some(
    (item) => (item.recipeId ?? item.idFood) === recipeId,
  );

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(recipe));
  };

  const recipeTitle = recipe.title || recipe.recipeName;
  const recipeImage = recipe.image || recipe.recipeImage;
  const recipeDescription = recipe.description || recipe.cookingDescription;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View testID="imageContainer">
        <Image
          source={{ uri: recipeImage }}
          style={styles.articleImage}
          resizeMode="cover"
        />
      </View>

      <View testID="topButtonsContainer" style={styles.topButtonsContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>GoBack</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleToggleFavorite}
        >
          <Text style={styles.favoriteText}>{isFavorite ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>

      <View testID="contentContainer" style={styles.contentContainer}>
        <Text style={styles.recipeTitle}>{recipeTitle}</Text>

        <View style={styles.descriptionContainer}>
          <Text style={styles.contentHeading}>Content</Text>

          <Text style={styles.descriptionText}>{recipeDescription}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  articleImage: {
    width: wp(100),
    height: hp(35),
    backgroundColor: "#EEEEEE",
  },

  topButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: wp(5),
    marginTop: hp(2),
  },

  backButton: {
    backgroundColor: "#F59E0B",
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    borderRadius: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: hp(1.8),
    fontWeight: "600",
  },

  favoriteButton: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: "#FFF1F2",
    justifyContent: "center",
    alignItems: "center",
  },

  favoriteText: {
    fontSize: hp(3),
    color: "#E11D48",
  },

  contentContainer: {
    marginHorizontal: wp(5),
    marginTop: hp(3),
    marginBottom: hp(4),
  },

  recipeTitle: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#333333",
  },

  descriptionContainer: {
    marginTop: hp(2),
  },

  contentHeading: {
    fontSize: hp(2.3),
    fontWeight: "bold",
    color: "#333333",
    marginBottom: hp(1),
  },

  descriptionText: {
    fontSize: hp(1.8),
    lineHeight: hp(3),
    color: "#666666",
  },
});
