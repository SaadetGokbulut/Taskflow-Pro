# TaskFlow Pro — Modern Görev & İş Akışı Yönetim Uygulaması

**TaskFlow Pro**, ReactJS, TypeScript ve Tailwind CSS kullanılarak geliştirilmiş; tarayıcı tabanlı `LocalStorage` veri kalıcılığına sahip, tam kapsamlı (CRUD) bir görev ve proje yönetim uygulamasıdır.


## Ekran Görüntüleri

![Genel Görünüm](./public/screenshots/app-preview.png)
![Tamamlanan Görevler Filtresi](./public/screenshots/completed-filter.png)
![Görev Güncelleme Modalı](./public/screenshots/edit-modal.png)

## Temel Özellikler (CRUD)

- **Ekleme (Create):** Başlık, açıklama, kategori, öncelik seviyesi ve son teslim tarihi ile yeni görev oluşturma.
- **Listeleme & Filtreleme (Read):** Duruma göre (Tümü, Aktif, Tamamlanan) filtreleme, anlık arama ve istatistik özeti.
- **Güncelleme (Update):** Modal arayüzü üzerinden görev detaylarını düzenleme ve tek tıkla tamamlandı işaretleme.
- **Silme (Delete):** İstenmeyen görevleri listeden ve `LocalStorage` deposundan kalıcı olarak kaldırma.

## Kullanılan Teknolojiler ve Mimari

- **Frontend Kütüphanesi:** React 18 + TypeScript (Vite)
- **Stil & Tasarım:** Tailwind CSS & Lucide Icons
- **Veri Kalıcılığı:** Web Storage API (`localStorage`)
- **Klasör Mimarisi:** `Components`, `Pages` ve `Interfaces` ayrımına dayalı modüler yapı

## Kurulum ve Çalıştırma

```bash
git clone https://github.com/KULLANICI_ADINIZ/taskflow-pro.git
cd taskflow-pro
npm install
npm run dev
```
