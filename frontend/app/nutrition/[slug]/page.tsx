"use client";

import { useContext, useEffect } from "react";
import { useParams } from "next/navigation";
import { MyUserContext } from "@/context/MyUserContext";
import ReceipeeCard from "@/components/Nutrition/ReceipeeCard";
import ReceipeeContent from "@/components/Nutrition/ReceipeeContent";

export default function ReceipeeDetailPage() {
  const context = useContext(MyUserContext);
  if (!context) return null;

  const { fetchRecipeDetails, recipeDetails, recipeList } = context;
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    // console.log(slug);
    if (slug) {
      fetchRecipeDetails(slug);
    }
  }, [slug]);

  // if (loading) {
  //   return <p className="text-center py-10">Loading...</p>;
  // }

  if (!recipeDetails) {
    return <p className="text-center py-10">Recipe not found</p>;
  }

  const recommendedRecipes = recipeList
    .filter(
      (recipe) =>
        recipe.category === recipeDetails.category &&
        recipe._id !== recipeDetails._id,
    )
    .slice(0, 3);

  const formattedContent = recipeDetails.content.map((section) => ({
    title: section.heading,
    items: section.list,
  }));

  return (
    <>
      <ReceipeeCard
        title={recipeDetails.name}
        image={recipeDetails.bgImage?.url}
        author={recipeDetails.author}
        date={recipeDetails.createdAt}
      />
      <ReceipeeContent
        content={formattedContent}
        recommendedRecipes={recommendedRecipes}
      />
    </>
  );
}
