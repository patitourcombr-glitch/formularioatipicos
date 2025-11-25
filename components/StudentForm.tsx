import React, { useState } from 'react';
import { 
  Smile, 
  Utensils, 
  Brain, 
  MessageCircle, 
  FileText,
  Pill,
  Phone,
  Camera,
  Paperclip,
  AlertTriangle,
  Send
} from 'lucide-react';
import { FormSection } from './FormSection';
import { StudentProfile, TripDetails } from '../types';

interface StudentFormProps {
  tripDetails: TripDetails;
}

export const StudentForm: React.FC<StudentFormProps> = ({ tripDetails }) => {
  const [profile, setProfile] = useState<StudentProfile>({
    name: '',
    age: '',
    birthday: '',
    photo: null, 
    communicationMethod: '',
    medications: '',
    likesToEat: '',
    dietaryRestrictions: '',
    triggers: '',
    calmingStrategies: '',
    hyperfocus: '',
    skills: '',
    medicalReport: null,
    guardianFatherName: '',
    guardianFatherPhone: '',
    guardianMotherName: '',
    guardianMotherPhone: ''
  });

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue = value;

    // Máscara de data para o campo de aniversário
    if (name === 'birthday') {
      let v = value.replace(/\D/g, ''); // Remove não dígitos
      if (v.length > 8) v = v.slice(0, 8); // Limita a 8 dígitos
      
      if (v.length >= 5) {
        finalValue = `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4)}`;
      } else if (v.length >= 3) {
        finalValue = `${v.slice(0, 2)}/${v.slice(2)}`;
      } else {
        finalValue = v;
      }
    }

    setProfile(prev => ({ ...prev, [name]: finalValue }));
  };

  const generateWhatsAppMessage = () => {
    const text = `Olá! Seguem abaixo a FOTO e o LAUDO do(a) aluno(a) *${profile.name}* da escola *${tripDetails.schoolName}*.

📋 *DETALHES DA VIAGEM:*
*Destino:* ${tripDetails.destination}
*Data:* ${tripDetails.date}
*Série:* ${tripDetails.grade || '-'}

👤 *DADOS DO ALUNO:*
*Idade:* ${profile.age} anos
*Aniversário:* ${profile.birthday}

💊 *SAÚDE / MEDICAMENTOS:*
${profile.medications}

🍔 *ALIMENTAÇÃO:*
*Gosta de comer:* ${profile.likesToEat}
*NÃO pode comer (Alergias):* ${profile.dietaryRestrictions}

🧠 *COMPORTAMENTO:*
*Comunicação:* ${profile.communicationMethod}
*Hiperfoco/Interesses:* ${profile.hyperfocus}
*O que irrita (Gatilhos):* ${profile.triggers}
*O que acalma:* ${profile.calmingStrategies}
*Habilidades:* ${profile.skills}

📞 *RESPONSÁVEIS:*
*Pai:* ${profile.guardianFatherName} - ${profile.guardianFatherPhone}
*Mãe:* ${profile.guardianMotherName} - ${profile.guardianMotherPhone}

⚠️ *ANEXOS:*
(Estou enviando as imagens logo após esta mensagem)
`.trim();

    return encodeURIComponent(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Gera o link e abre o WhatsApp
    const message = generateWhatsAppMessage();
    // Número da Patitour: 19 99747-4575
    window.open(`https://wa.me/5519997474575?text=${message}`, '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="relative mt-6">
      {/* Credit Badge */}
      <div className="hidden md:flex absolute -top-16 right-0 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 items-center max-w-[300px]">
         <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 uppercase tracking-wide">Metodologia</span>
            <span className="text-sm font-bold text-gray-700 leading-tight">Fabrine Fernandes Psicopedagoga</span>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Column: Photo & Basics */}
        <div className="md:col-span-4 space-y-8">
          
          {/* Photo Placeholder */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="w-48 h-48 bg-brand-light rounded-lg border-2 border-dashed border-brand-green/30 flex flex-col items-center justify-center mb-4 text-brand-green/60">
                <Smile size={48} className="mb-2" />
                <span className="text-sm font-bold">FOTO DO ALUNO</span>
            </div>
            <div className="bg-brand-green/10 text-brand-green text-xs font-bold px-3 py-2 rounded-full flex items-center gap-1">
              <Camera size={12} />
              Enviar pelo WhatsApp ao final
            </div>
          </div>

          {/* Basic Info */}
          <FormSection title="Dados Básicos" icon={<FileText size={20} />}>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Nome Completo <span className="text-red-500">*</span></label>
              <input 
                required
                name="name"
                value={profile.name}
                onChange={handleTextChange}
                className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                placeholder="Nome do aluno"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Idade <span className="text-red-500">*</span></label>
                <input 
                  required
                  type="number"
                  name="age"
                  value={profile.age}
                  onChange={handleTextChange}
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                  placeholder="Anos"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Aniversário <span className="text-red-500">*</span></label>
                <input 
                  required
                  type="text" 
                  name="birthday"
                  value={profile.birthday}
                  onChange={handleTextChange}
                  placeholder="DD/MM/AAAA"
                  maxLength={10}
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                />
              </div>
            </div>
          </FormSection>

           {/* Laudo Placeholder */}
           <FormSection title="Laudo Médico" icon={<Paperclip size={20} />} color="text-blue-500">
            <div className="border-2 border-dashed border-blue-200 rounded-xl p-6 text-center bg-blue-50/50 flex flex-col items-center justify-center gap-3">
              <FileText className="text-blue-400" size={32} />
              <div className="flex flex-col">
                <span className="text-blue-700 font-bold text-sm">O Laudo Médico é Obrigatório</span>
                <span className="text-blue-500 text-xs mt-1">Por favor, envie o arquivo PDF ou Foto pelo WhatsApp após clicar em Enviar.</span>
              </div>
            </div>
          </FormSection>

           {/* Medicamentos */}
           <FormSection title="Medicamentos" icon={<Pill size={20} />} color="text-red-500">
             <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  Faz uso de medicação contínua ou específica? (Se sim, qual e como usar?) <span className="text-red-500">*</span>
                </label>
                <textarea 
                  required
                  name="medications"
                  value={profile.medications}
                  onChange={handleTextChange}
                  rows={4}
                  className="w-full p-3 bg-red-50 rounded-xl border border-red-100 focus:border-red-300 focus:bg-white focus:ring-0 transition-all outline-none resize-none mb-4"
                  placeholder="Ex: Toma Ritalina 10mg após o almoço. Se tiver dor, toma Dipirona..."
                />
                
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex gap-3 items-start">
                  <AlertTriangle className="text-yellow-600 shrink-0 mt-0.5" size={20} />
                  <p className="text-sm text-yellow-800 font-medium leading-relaxed">
                     Caso vá enviar medicação no dia da viagem, coloque em um 
                     <strong> saquinho plástico transparente</strong> identificado com o nome do aluno,
                     contendo a receita ou a forma de usar por escrito dentro.
                  </p>
                </div>
             </div>
          </FormSection>
        </div>

        {/* Right Column: Details */}
        <div className="md:col-span-8 space-y-8">
          
          <FormSection title="Comunicação e Social" icon={<MessageCircle size={20} />}>
            <div>
               <label className="block text-sm font-medium text-gray-600 mb-2">Como me comunico? <span className="text-red-500">*</span></label>
               <input 
                  required
                  name="communicationMethod"
                  value={profile.communicationMethod}
                  onChange={handleTextChange}
                  placeholder="Ex: Verbalmente, PECS, Sinais, Gestos..."
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                />
            </div>
          </FormSection>

          <FormSection title="Alimentação" icon={<Utensils size={20} />}>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">O que eu gosto de comer: <span className="text-red-500">*</span></label>
                <input 
                  required
                  name="likesToEat"
                  value={profile.likesToEat}
                  onChange={handleTextChange}
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                  placeholder="Alimentos preferidos"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-red-500 mb-2">O que eu NÃO POSSO COMER: <span className="text-red-500">*</span></label>
                <input 
                  required
                  name="dietaryRestrictions"
                  value={profile.dietaryRestrictions}
                  onChange={handleTextChange}
                  className="w-full p-3 bg-red-50 rounded-xl border border-red-100 focus:border-red-400 focus:bg-white focus:ring-0 transition-all outline-none placeholder-red-300 text-red-700"
                  placeholder="Se não houver, escreva 'Nenhuma'"
                />
              </div>
            </div>
          </FormSection>

          <FormSection title="Comportamento e Interesses" icon={<Brain size={20} />}>
            <div className="space-y-6">
               <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">Hiperfoco / Interesses Restritos: <span className="text-red-500">*</span></label>
                <input 
                  required
                  name="hyperfocus"
                  value={profile.hyperfocus}
                  onChange={handleTextChange}
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                  placeholder="Ex: Dinossauros, Trens, Minecraft..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">O que pode me deixar irritado ou nervoso(a): <span className="text-red-500">*</span></label>
                <textarea 
                  required
                  name="triggers"
                  value={profile.triggers}
                  onChange={handleTextChange}
                  rows={3}
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none resize-none"
                  placeholder="Ex: Barulhos altos, toques inesperados, mudanças bruscas..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">O que me ajuda a ficar calmo / feliz: <span className="text-red-500">*</span></label>
                <textarea 
                  required
                  name="calmingStrategies"
                  value={profile.calmingStrategies}
                  onChange={handleTextChange}
                  rows={3}
                  className="w-full p-3 bg-brand-yellow/10 rounded-xl border border-brand-yellow/20 focus:border-brand-yellow focus:bg-white focus:ring-0 transition-all outline-none resize-none placeholder-gray-400 text-gray-800"
                  placeholder="Ex: Ouvir música, abraço apertado, ficar num cantinho quieto, tablet..."
                />
              </div>

               <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">O que eu já sei fazer (Habilidades): <span className="text-red-500">*</span></label>
                <textarea 
                  required
                  name="skills"
                  value={profile.skills}
                  onChange={handleTextChange}
                  rows={3}
                  className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none resize-none"
                  placeholder="Ex: Amarrar sapatos, comer sozinho, usar banheiro..."
                />
              </div>
            </div>
          </FormSection>

          <FormSection title="Contatos dos Responsáveis" icon={<Phone size={20} />} color="text-brand-green">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Nome do Pai / Responsável 1 <span className="text-red-500">*</span></label>
                    <input 
                      required
                      name="guardianFatherName"
                      value={profile.guardianFatherName}
                      onChange={handleTextChange}
                      className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                      placeholder="Nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Telefone (com DDD) <span className="text-red-500">*</span></label>
                    <input 
                      required
                      name="guardianFatherPhone"
                      value={profile.guardianFatherPhone}
                      onChange={handleTextChange}
                      className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                      placeholder="(XX) 99999-9999"
                    />
                  </div>
               </div>

               <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Nome da Mãe / Responsável 2 <span className="text-red-500">*</span></label>
                    <input 
                      required
                      name="guardianMotherName"
                      value={profile.guardianMotherName}
                      onChange={handleTextChange}
                      className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                      placeholder="Nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Telefone (com DDD) <span className="text-red-500">*</span></label>
                    <input 
                      required
                      name="guardianMotherPhone"
                      value={profile.guardianMotherPhone}
                      onChange={handleTextChange}
                      className="w-full p-3 bg-gray-50 rounded-xl border-transparent focus:border-brand-green focus:bg-white focus:ring-0 transition-all outline-none"
                      placeholder="(XX) 99999-9999"
                    />
                  </div>
               </div>
            </div>
          </FormSection>
          
          <button 
            type="submit" 
            className="w-full py-4 bg-[#25D366] text-white font-bold rounded-xl shadow-lg shadow-green-500/30 hover:bg-[#20bd5a] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            <Send size={20} className="fill-white" />
            ENVIAR INFORMAÇÕES PELO WHATSAPP
          </button>
          <p className="text-center text-base font-bold text-gray-700 mt-4">
            Ao clicar, o WhatsApp abrirá com todas as respostas preenchidas. Anexe a Foto e o Laudo em seguida.
          </p>

        </div>
      </div>
    </form>
  );
};