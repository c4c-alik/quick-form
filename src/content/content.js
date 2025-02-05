function collectFormData() {
    const forms = Array.from(document.forms);
    console.log(forms)
    return forms.map(form => {
        const elements = Array.from(form.elements).filter(el => el.name);
        const data = {};
        elements.forEach(el => {
            if (el.type === 'checkbox' || el.type === 'radio') {
                if (el.checked) data[el.name] = el.value;
            } else {
                data[el.name] = el.value;
            }
        });
        return {
            id: form.id,
            name: form.name,
            data: data
        };
    });
}