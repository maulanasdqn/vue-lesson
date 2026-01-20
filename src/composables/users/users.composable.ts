export const useUserComposable = () => {
  const tableHead = [
    {
      key: "id",
      label: "id",
    },
    {
      key: "name",
      label: "Name",
    },
  ];

  const tableBody = [
    {
      id: "2",
      name: "Maulana",
    },
    {
      id: "3",
      name: "Unny",
    },
  ];

  return {
    tableHead,
    tableBody,
  };
};
