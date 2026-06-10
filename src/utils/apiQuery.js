const BASE_URL = `${process.env.REACT_APP_API_URL}`
const BASE_PC = `${process.env.REACT_APP_API_PC}`

export const post = async (path, data) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create");

  return res.json();
};

export const get = async (path) => {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error("Failed to fetch");
  const data = await res.json();
  return data;
};

export const put = async (path, data) => {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw new Error('Failed to update');
  
  return res.json();
};

export const postFormData = async (path, formData) => {
  const res = await fetch(`${BASE_PC}${path}`, {
    method: "POST",
    headers: {
      'X-Requested-With': 'XMLHttpRequest',
      ...(csrfToken && { 'X-CSRF-TOKEN': csrfToken }),
    },
    body: formData,
  });

  if (!res.ok) throw new Error("Failed to create");

  const data = await res.json();

  return data.data;
};

export const postSubmission = async (path, data) => {
  const res = await fetch(`https://api-stage-expense.mutuapps.com/api${path}`, {
    method: "POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    // Coba dapatkan error message
    const errorText = await res.text().catch(() => 'No error details');
    throw new Error(`Failed to create: ${res.status} - ${errorText}`);
  }

  // Cek jika response kosong
  const contentLength = res.headers.get('content-length');
  if (res.status === 204 || contentLength === '0') {
    return { success: true }; // Return default success object
  }

  // Coba parse JSON
  try {
    return await res.json();
  } catch (error) {
    // Jika gagal parse JSON, mungkin response kosong
    console.warn('JSON parse failed, response might be empty');
    return { success: true };
  }
};