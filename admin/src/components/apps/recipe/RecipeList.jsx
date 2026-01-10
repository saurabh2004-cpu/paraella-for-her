// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import RecipeListItem from './RecipeListItem';

const RecipeList = ({ showrightSidebar }) => {
  const { filteredRecipeList, selectRecipe, selectedRecipe } = useContext(MyContext);

  const handleRecipeClick = (recipe) => {
    selectRecipe(recipe);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredRecipeList.map((item, index) => (
          <RecipeListItem
            key={index}
            active={item._id === selectedRecipe?._id}
            {...item}
            onRecipeClick={() => handleRecipeClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default RecipeList;
