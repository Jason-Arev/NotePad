// Simple test script to verify note creation
const testCreateNote = async () => {
  try {
    const response = await fetch('http://localhost:5001/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'Test Note',
        content: 'This is a test note created from script'
      })
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✅ Note created successfully:', result);
    } else {
      const error = await response.text();
      console.log('❌ Failed to create note:', response.status, error);
    }
  } catch (error) {
    console.error('❌ Network error:', error.message);
  }
};

testCreateNote();