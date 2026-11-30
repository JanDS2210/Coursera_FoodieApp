import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function RecipesFormScreen({ route, navigation }) {
  const { recipeToEdit, recipeIndex, onrecipeEdited } = route.params || {};
  const [title, setTitle] = useState(recipeToEdit ? recipeToEdit.title : "");
  const [image, setImage] = useState(recipeToEdit ? recipeToEdit.image : "");
  const [description, setDescription] = useState(
    recipeToEdit ? recipeToEdit.description : "",
  );
  const [ingredients, setIngredients] = useState(
    Array.isArray(recipeToEdit?.ingredients)
      ? recipeToEdit.ingredients.join("\n")
      : recipeToEdit?.ingredients || "",
  );

  const [instructions, setInstructions] = useState(
    recipeToEdit?.instructions || "",
  );
  const saveRecipe = async () => {
    if (!title.trim()) {
      Alert.alert("Missing information", "Please enter a recipe name.");
      return;
    }

    // Convert each non-empty line into an array item.
    const ingredientsArray = ingredients
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const newRecipe = {
      title: title.trim(),
      image: image.trim(),
      description: description.trim(),
      ingredients: ingredientsArray,
      instructions: instructions.trim(),
    };

    try {
      const storedRecipes = await AsyncStorage.getItem("customrecipes");
      const recipes = storedRecipes ? JSON.parse(storedRecipes) : [];

      if (recipeToEdit && recipeIndex !== undefined) {
        recipes[recipeIndex] = {
          ...recipes[recipeIndex],
          ...newRecipe,
        };
      } else {
        recipes.push(newRecipe);
      }

      await AsyncStorage.setItem("customrecipes", JSON.stringify(recipes));

      if (recipeToEdit && onrecipeEdited) {
        onrecipeEdited();
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Could not save your recipe.");
      console.error("Error saving recipe:", error);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>
        {recipeToEdit ? "Edit Recipe" : "Add New Recipe"}
      </Text>

      <Text style={styles.label}>Recipe name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter recipe name"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Image URL</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter image URL"
        value={image}
        onChangeText={setImage}
        autoCapitalize="none"
      />

      {image.trim() !== "" && (
        <Image
          source={{ uri: image }}
          style={styles.preview}
          resizeMode="cover"
        />
      )}

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Enter recipe description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Ingredients</Text>
      <Text style={styles.hint}>Enter one ingredient per line.</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder={"Example:\n200g pasta\n2 tomatoes\n1 onion"}
        value={ingredients}
        onChangeText={setIngredients}
        multiline
      />

      <Text style={styles.label}>Instructions</Text>
      <TextInput
        style={[styles.input, styles.instructionsInput]}
        placeholder="Write the preparation instructions here..."
        value={instructions}
        onChangeText={setInstructions}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity style={styles.saveButton} onPress={saveRecipe}>
        <Text style={styles.saveButtonText}>Save Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: wp(5),
    paddingBottom: hp(5),
  },
  heading: {
    fontSize: hp(3),
    fontWeight: "bold",
    marginBottom: hp(2),
    color: "#333333",
  },
  label: {
    fontSize: hp(1.9),
    fontWeight: "600",
    marginTop: hp(2),
    marginBottom: hp(0.8),
    color: "#333333",
  },
  hint: {
    fontSize: hp(1.5),
    color: "#777777",
    marginBottom: hp(0.8),
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 10,
    padding: wp(3),
    fontSize: hp(1.8),
    color: "#333333",
  },
  multiline: {
    minHeight: hp(12),
    textAlignVertical: "top",
  },
  instructionsInput: {
    minHeight: hp(18),
    textAlignVertical: "top",
  },
  preview: {
    width: "100%",
    height: hp(22),
    borderRadius: 10,
    marginTop: hp(1),
  },
  saveButton: {
    backgroundColor: "#F59E0B",
    padding: hp(1.8),
    borderRadius: 12,
    alignItems: "center",
    marginTop: hp(3),
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: hp(2),
    fontWeight: "bold",
  },
});
