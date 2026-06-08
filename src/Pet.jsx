const Pet = ({ name, type, description }) => {
  return (
    <div>
      <h1>{name}</h1>
      <h2>{type}</h2>
      <h2>{description}</h2>
    </div>
  );
};

export default Pet;
