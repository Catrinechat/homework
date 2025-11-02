import React from 'react';
import CardComponent from '../components/CardComponent';

const CardsPages = () => {
  return (
    <div>
        <div className="row g-4">
        <div className="col-md-4">
           <CardComponent
            title="Лягушка 1"
            imageUrl={`${process.env.PUBLIC_URL}/images/лягушка1.jpg`}
            description="Это самая крутая лягушечка 1"
            imageAlt="Лягушечка 1"/>
   </div>
         <div className="col-md-4">
             <CardComponent
            title="Лягушка 2"
            imageUrl={`${process.env.PUBLIC_URL}/images/лягушка 2.png`}
            description="Это самая крутая лягушечка 2"
            imageAlt="Лягушечка 2"/>
     </div>
      <div className="col-md-4">
             <CardComponent
            title="Лягушка 3"
            imageUrl={`${process.env.PUBLIC_URL}/images/лягушка 3.jpg`}
            description="Это самая крутая лягушечка 2"
            imageAlt="Лягушечка 2"/>
     </div>

     <div className="col-md-4">
            <CardComponent
            title="Лягушка 4"
            imageUrl={`${process.env.PUBLIC_URL}/images/лягушка1.jpg`}
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Лягушка 5"
            imageUrl={`${process.env.PUBLIC_URL}/images/лягушка 3.jpg`}
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Лягушка 6"
            imageUrl="/images/лягушка1.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      <div className="col-md-4">
            <CardComponent
            title="Лягушка 7"
            imageUrl="/images/лягушка 3.jpg"
            description="Это самая крутая лягушечка 3"
            imageAlt="Лягушечка 3"/>
      </div>
      </div>
    </div>
  );
};

export default CardsPages