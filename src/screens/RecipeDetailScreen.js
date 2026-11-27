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
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

// Add your favorite action import here.
// Example: import { toggleFavorite } from "../redux/favoriteSlice";

export default function RecipeDetailScreen(props) {
  const recipe = props.route.params.recipe;

  const navigation = useNavigation();
  const dispatch = useDispatch();

  // Adjust this selector to match your Redux store structure.
  const favoriteRecipes = useSelector(
    (state) => state.favorites.favoriterecipes,
  );

  const isFavorite = favoriteRecipes?.some(
    (item) => item.recipeId === recipe.recipeId,
  );

  const handleFavorite = () => {
    // Replace toggleFavorite with your actual Redux action.
    dispatch(toggleFavorite(recipe));
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Recipe image */}
      <View testID="imageContainer">
        <Image
          source={{ uri: recipe.recipeImage }}
          style={styles.recipeImage}
          resizeMode="cover"
        />
      </View>

      {/* Back and Favorite buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>← Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleFavorite}>
          <Text style={styles.buttonText}>
            {isFavorite ? "♥ Favorite" : "♡ Favorite"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recipe title */}
      <View testID="recipeTitle" style={styles.sectionContainer}>
        <Text style={styles.recipeTitle}>{recipe.recipeName}</Text>
      </View>

      {/* Recipe category */}
      <View testID="recipeCategory" style={styles.sectionContainer}>
        <Text style={styles.categoryText}>
          {recipe.category || recipe.recipeCategory}
        </Text>
      </View>

      {/* Recipe information */}
      <View testID="miscContainer" style={styles.miscContainer}>
        <Text style={styles.miscText}>🕒 35 Mins</Text>
        <Text style={styles.miscText}>👥 03 Servings</Text>
        <Text style={styles.miscText}>🔥 103 Cal</Text>
        <Text style={styles.miscText}>🎚️ Medium</Text>
      </View>

      {/* Ingredients */}
      <View testID="sectionContainer" style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Ingredients</Text>

        <View testID="ingredientsList">
          {recipe.ingredients?.map((i, index) => (
            <View key={index} style={styles.ingredientRow}>
              <Text style={styles.ingredientName}>{i.ingredientName}</Text>

              <Text style={styles.ingredientMeasure}>{i.measure}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Instructions */}
      <View testID="sectionContainer" style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Instructions</Text>

        <Text style={styles.instructionsText}>{recipe.recipeInstructions}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  recipeImage: {
    width: wp(100),
    height: hp(35),
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: wp(5),
    marginTop: hp(2),
  },

  actionButton: {
    backgroundColor: "#F59E0B",
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    borderRadius: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  sectionContainer: {
    marginHorizontal: wp(5),
    marginTop: hp(2),
  },

  recipeTitle: {
    fontSize: hp(3),
    fontWeight: "bold",
    color: "#333333",
  },

  categoryText: {
    fontSize: hp(2),
    color: "#F59E0B",
    fontWeight: "600",
  },

  miscContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginHorizontal: wp(5),
    marginTop: hp(2),
    backgroundColor: "#F5F5F5",
    padding: wp(3),
    borderRadius: 15,
  },

  miscText: {
    fontSize: hp(1.6),
    color: "#444444",
    marginVertical: hp(0.5),
  },

  sectionTitle: {
    fontSize: hp(2.5),
    fontWeight: "bold",
    color: "#333333",
    marginBottom: hp(1.5),
  },

  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: hp(1),
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },

  ingredientName: {
    fontSize: hp(1.8),
    color: "#444444",
  },

  ingredientMeasure: {
    fontSize: hp(1.8),
    color: "#777777",
  },

  instructionsText: {
    fontSize: hp(1.8),
    lineHeight: hp(3),
    color: "#555555",
    marginBottom: hp(4),
  },
});
