/**
 * @typedef {Object} Contact
 * @property {string} id - El identificador del contacto
 * @property {string} name - El nombre del contacto
 * @property {string} phone - El numero telefonico del contacto
 */

/**
 * @type {Contact[]}
 */
let contacts = [];

/**
 * Crea un contacto en el array
 * @param {Object} payload - La data para crear el contacto
 * @param {Contact['name']} payload.name - El nombre del contacto
 * @param {Contact['phone']} payload.phone - El telefono del contacto
 * @returns {Contact} El contacto creado
 */
const addOne = ({ name, phone }) => {
  const newContact = {
    id: crypto.randomUUID(),
    name,
    phone,
  };
  contacts = contacts.concat(newContact);
  return newContact;
};

/**
 * Borra un contacto filtrando por el id.
 * @param {Contact['id']} id - El id del contacto a eliminar
 * @returns {Contact} El contacto eliminado.
 */
const deleteOneById = (id) => {
  const contactToDelete = contacts.find((contact) => contact.id === id);
  contacts = contacts.filter((contact) => contact.id !== id);
  return contactToDelete;
};

/**
 * Actualiza un contacto mediante el id.
 * @param {Contact['id']} id - El id del contacto
 * @param {Object} payload
 * @param {Contact['name']} payload.name - El nombre del contacto
 * @param {Contact['phone']} payload.phone - El telefono del contacto
 * @returns {Contact} El contacto creado
 *
 */
const updateOneById = (id, payload) => {
  const contactToUpdate = contacts.find((contact) => contact.id === id);
  const contactUpdated = {
    ...contactToUpdate,
    name: payload.name,
    phone: payload.phone,
  };
  contacts = contacts.map((contact) =>
    contact.id === id ? contactUpdated : contact,
  );
  return contactUpdated;
};

const contactService = {
  addOne,
  deleteOneById,
  updateOneById,
};
export default contactService;
