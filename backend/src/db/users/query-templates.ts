export const GET_USERS_WITH_ADDRESS = `
 SELECT 
    u.id AS user_id, 
    u.name, 
    u.email, 
    JSON_OBJECT(
      'id', a.id,
      'user_id', a.user_id,
      'street', a.street,
      'city', a.city,
      'state', a.state,
      'zipcode', a.zipcode
    ) AS address
  FROM 
    users u
  LEFT JOIN 
    addresses a ON u.id = a.user_id
  ORDER BY 
    u.name 
  LIMIT ?, ?
`;

export const GET_USERS_COUNT = "SELECT COUNT(*) as count FROM users";
