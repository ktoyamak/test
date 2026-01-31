# 🏙️ Nostalgic Town

30年前の写真を投稿して、AIが当時の町並みを再現するWebアプリケーション

## 📋 機能

### 現在実装済み（MVP）
- ✅ Google Maps上での写真投稿
- ✅ 位置情報と撮影年の記録
- ✅ 地図上にピン表示
- ✅ 投稿写真の閲覧
- ✅ Firebase Storageへの画像保存
- ✅ Firestore Databaseでのメタデータ管理

### 今後追加予定
- 🔜 ユーザー認証（Firebase Auth）
- 🔜 AI画像合成機能（Stable Diffusion）
- 🔜 3D空間再構成（NeRF/Gaussian Splatting）
- 🔜 タイムライン表示
- 🔜 エリア別フィルタリング
- 🔜 ソーシャル機能（いいね、コメント）

## 🚀 セットアップ

### 1. 必要なもの

- Node.js 18.x 以上
- npm または yarn
- Googleアカウント（Maps API用）
- Firebaseアカウント

### 2. プロジェクトのクローン

```bash
# このディレクトリをダウンロード
cd nostalgic-town
```

### 3. 依存関係のインストール

```bash
npm install
```

### 4. Firebase プロジェクトの作成

1. [Firebase Console](https://console.firebase.google.com/) にアクセス
2. 新しいプロジェクトを作成
3. Firestore Database を有効化
   - テストモードで開始（後で本番用ルールに変更）
4. Firebase Storage を有効化
5. プロジェクト設定から Firebase 構成情報を取得

### 5. Google Maps API の設定

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. 新しいプロジェクトを作成
3. APIとサービス → ライブラリ から以下を有効化:
   - Maps JavaScript API
   - Places API
4. 認証情報 → APIキーを作成
5. APIキーの制限を設定（本番環境では必須）

### 6. 環境変数の設定

`.env.local.example` をコピーして `.env.local` を作成:

```bash
cp .env.local.example .env.local
```

`.env.local` を編集して、Firebase と Google Maps の認証情報を入力:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 7. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開く

## 📱 使い方

1. **地図上をクリック** - 写真を投稿したい場所をクリック
2. **写真を選択** - アップロードする写真を選択
3. **情報を入力** - 撮影年と説明を入力
4. **投稿** - 「投稿する」ボタンをクリック
5. **閲覧** - 地図上のピンをクリックして他の人の投稿を見る

## 🏗️ プロジェクト構造

```
nostalgic-town/
├── app/
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx             # メインページ
│   └── globals.css          # グローバルCSS
├── components/
│   ├── Map.tsx              # Google Map コンポーネント
│   ├── PhotoUploadModal.tsx # 写真アップロードモーダル
│   └── PhotoViewer.tsx      # 写真閲覧モーダル
├── lib/
│   ├── firebase.ts          # Firebase設定
│   ├── firestore.ts         # Firestore操作
│   └── types.ts             # TypeScript型定義
└── public/                  # 静的ファイル
```

## 🔧 技術スタック

- **フロントエンド**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **地図**: Google Maps JavaScript API
- **データベース**: Firebase Firestore
- **ストレージ**: Firebase Storage
- **デプロイ**: Vercel (推奨)

## 📦 デプロイ

### Vercel へのデプロイ

1. [Vercel](https://vercel.com/) にサインアップ
2. GitHub リポジトリと連携
3. 環境変数を設定
4. デプロイ

```bash
# Vercel CLI を使用する場合
npm install -g vercel
vercel
```

## 🔒 セキュリティ設定

### Firebase Security Rules

Firestore のセキュリティルールを設定（本番環境では必須）:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /photos/{photoId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

Storage のセキュリティルール:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /photos/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Google Maps API の制限

1. HTTPリファラー制限を設定
2. APIキーの使用制限を設定
3. 課金アラートを設定

## 🐛 トラブルシューティング

### よくある問題

**Q: 地図が表示されない**
- Google Maps API キーが正しく設定されているか確認
- APIが有効化されているか確認
- ブラウザのコンソールでエラーを確認

**Q: 写真がアップロードできない**
- Firebase Storage が有効化されているか確認
- セキュリティルールが正しく設定されているか確認

**Q: ビルドエラーが出る**
```bash
# node_modulesとキャッシュを削除して再インストール
rm -rf node_modules .next
npm install
```

## 📝 今後の開発予定

### Phase 2: AI統合
- [ ] Stable Diffusion API 連携
- [ ] 同じ場所の写真をグループ化
- [ ] AI画像合成機能

### Phase 3: 高度な機能
- [ ] NeRF/Gaussian Splatting 実装
- [ ] タイムライン UI
- [ ] VR/AR 対応

## 🤝 コントリビューション

プルリクエスト歓迎！

## 📄 ライセンス

MIT License

## 👤 作成者

あなた！

---

**質問や問題がある場合は Issue を作成してください** 🙌
