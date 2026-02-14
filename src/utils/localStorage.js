export const getUsers = () => JSON.parse(localStorage.getItem('users') || '[]');

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
};

export const getCurrentUser = () => JSON.parse(localStorage.getItem('currentUser') || 'null');

export const setCurrentUser = (user) => localStorage.setItem('currentUser', JSON.stringify(user));

export const logout = () => localStorage.removeItem('currentUser');

export const getSubjects = () => {
  const user = getCurrentUser();
  if (!user) return [];
  return JSON.parse(localStorage.getItem(`subjects_${user.email}`) || '[]');
};

export const saveSubjects = (subjects) => {
  const user = getCurrentUser();
  if (user) {
    localStorage.setItem(`subjects_${user.email}`, JSON.stringify(subjects));
  }
};
