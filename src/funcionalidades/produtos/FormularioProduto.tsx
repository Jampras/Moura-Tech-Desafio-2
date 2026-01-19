import React, { useState, useEffect } from 'react';
import { Produto, DadosProduto } from '../../tipos';
import { Input } from '../../componentes/ui/Input';
import { Botao } from '../../componentes/ui/Botao';

interface PropsFormularioProduto {
  dadosIniciais?: Produto;
  onSubmit: (data: DadosProduto) => void;
  onCancel: () => void;
}

export const FormularioProduto: React.FC<PropsFormularioProduto> = ({ dadosIniciais, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<DadosProduto>({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    image: 'https://picsum.photos/400/400'
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DadosProduto, string>>>({});

  useEffect(() => {
    if (dadosIniciais) {
      setFormData({
        name: dadosIniciais.name,
        description: dadosIniciais.description,
        price: dadosIniciais.price,
        stock: dadosIniciais.stock,
        image: dadosIniciais.image
      });
    }
  }, [dadosIniciais]);

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
      isValid = false;
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'O preço deve ser maior que zero';
      isValid = false;
    }

    if (!formData.stock || formData.stock <= 0) {
      newErrors.stock = 'O estoque deve ser maior que zero';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nome do Produto"
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
        error={errors.name}
        placeholder="Ex: Bateria Moura 60Ah"
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Preço (R$)"
          type="number"
          step="0.01"
          min="0.01"
          value={formData.price || ''}
          onChange={e => setFormData({ ...formData, price: e.target.value ? parseFloat(e.target.value) : 0 })}
          error={errors.price}
        />

        <Input
          label="Estoque"
          type="number"
          step="1"
          min="1"
          value={formData.stock || ''}
          onChange={e => setFormData({ ...formData, stock: e.target.value ? parseInt(e.target.value) : 0 })}
          error={errors.stock}
        />
      </div>

      <Input
        label="URL da Imagem"
        value={formData.image}
        onChange={e => setFormData({ ...formData, image: e.target.value })}
        placeholder="https://..."
      />

      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">Descrição</label>
        <textarea
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-moura-blue min-h-[80px]"
          value={formData.description}
          onChange={e => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="flex gap-3 pt-4 border-t border-slate-100">
        <Botao type="button" variant="ghost" className="flex-1" onClick={onCancel}>
          Cancelar
        </Botao>
        <Botao type="submit" variant="secondary" className="flex-1">
          {dadosIniciais ? 'Salvar Alterações' : 'Cadastrar Produto'}
        </Botao>
      </div>
    </form>
  );
};