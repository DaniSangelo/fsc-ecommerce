import React, { useEffect } from 'react';
import './categories.styles.css'
import Category from '../../types/category.type';

const Categories = () => {
  const [categories, setCategories] = React.useState<Category[]>([]);
  console.log({ categories })
  const fetchCategories = async () => {
    try {
      const data: Category[] = [
        {
          "id": "44ec5e72-9c62-4f64-9b03-c4357b12a31c",
          "name": "hats",
          "displayName": "Hats",
          "imageUrl": "https://unsplash.com/pt-br/fotografias/foto-retrato-oof-mulher-vestindo-chapeu-de-cowboy-cinza-rr4bawLxOjc"
        },
        {
          "id": "ae835da0-3892-4c0d-aebc-5853bd06f27f",
          "name": "tenis",
          "displayName": "Sneakers",
          "imageUrl": "https://unsplash.com/pt-br/fotografias/branco-e-azul-nike-forca-aerea-1-alta-jvoZ-Aux9aw"
        },
        {
          "id": "d454451d-d24f-44fb-a167-1f0d43ca990c",
          "name": "jackets",
          "displayName": "Jackets",
          "imageUrl": "https://unsplash.com/pt-br/fotografias/jaqueta-zip-up-de-couro-preto-no-tecido-branco-nsRBbE6-YLs"
        },
        {
          "id": "42da749c-bfb2-47a1-817e-64b8c670336c",
          "name": "female",
          "displayName": "Women",
          "imageUrl": "https://unsplash.com/pt-br/fotografias/mulher-olhando-para-os-lados-encostada-na-parede-branca-6W4F62sN_yI"
        },
        {
          "id": "9bac512a-5fa1-4ea9-8bc3-090bfff75d1b",
          "name": "male",
          "displayName": "Men",
          "imageUrl": "https://unsplash.com/pt-br/fotografias/um-homem-usando-oculos-olhando-para-a-distancia-CjMhwsnG8D4"
        }
      ]
      setCategories(data)
    } catch (err) {
      console.log({ err })
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])
  return (
    <div className="categories-container">
      <div className="categories-content">
        {categories.map((category) => {
          return <div key={category.id}>
            {category.displayName}
          </div>
        })}
      </div>
    </div>
  );
}

export default Categories;