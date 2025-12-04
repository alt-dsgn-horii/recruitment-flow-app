# 採用フローアプリケーション

`odata-model-definition.json` を元に構築した、モダンな採用管理Webアプリケーションです。

## 🚀 特徴

- **React + TypeScript**: 型安全な開発
- **Vite**: 高速な開発サーバーとビルド
- **ODataモデル統合**: `recruitment-data-models` パッケージを使用
- **モダンUI**: レスポンシブデザイン、カードレイアウト
- **ダッシュボード**: 統計情報、ステージ別分布、最近の応募者
- **求人管理**: フィルタリング、詳細表示
- **応募者管理**: ステージ別フィルター、評価表示

## 📦 技術スタック

- **フレームワーク**: React 18
- **言語**: TypeScript
- **ビルドツール**: Vite
- **ルーティング**: React Router DOM
- **アイコン**: Lucide React
- **データモデル**: recruitment-data-models (ローカルパッケージ)

## 🛠️ セットアップ

### 前提条件

- Node.js 18以上
- npm または yarn

### インストール

```bash
# 依存関係のインストール
npm install

# recruitment-data-modelsパッケージのビルド（初回のみ）
cd ../recruitment-data-models
npm install
npm run build
cd ../recruitment-flow-app
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:5173/ を開きます。

### ビルド

```bash
npm run build
```

ビルド成果物は `dist/` ディレクトリに生成されます。

## 📁 プロジェクト構造

```
recruitment-flow-app/
├── src/
│   ├── main.tsx                    # エントリーポイント
│   ├── App.tsx                     # ルーティング設定
│   ├── index.css                   # グローバルスタイル
│   ├── services/
│   │   ├── odata-client.ts         # ODataクライアント
│   │   └── model-loader.ts         # モデル定義読み込み
│   ├── components/
│   │   └── Layout/
│   │       ├── Layout.tsx          # メインレイアウト
│   │       └── Layout.css
│   ├── pages/
│   │   ├── Dashboard.tsx           # ダッシュボード
│   │   ├── Dashboard.css
│   │   ├── Jobs.tsx                # 求人一覧
│   │   ├── Jobs.css
│   │   ├── Applicants.tsx          # 応募者一覧
│   │   └── Applicants.css
│   └── data/
│       └── odata-model.json        # データモデル定義
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎯 主要機能

### ダッシュボード (`/`)

- 募集中の求人数、総応募者数、内定者数の統計
- 選考ステージ別の応募者分布グラフ
- 最近の応募者一覧（最新5件）

### 求人管理 (`/jobs`)

- 求人一覧のカード表示
- フィルタリング（すべて/募集中/募集終了）
- 求人詳細（部署、雇用形態、勤務地、給与、必須要件）

### 応募者管理 (`/applicants`)

- 応募者カード表示（プロフィール、連絡先、スキル）
- 選考ステージ別フィルター
- 評価スコア表示（星評価）
- スキルタグ表示

## 🔧 データソース

現在は**モックデータ**で動作しています。実際のODataサーバーと統合する場合は、`src/services/odata-client.ts` の設定を変更してください：

```typescript
// モックデータを使用（開発用）
export const odataClient = new ODataClient('http://localhost:3001/odata', true);

// 実際のサーバーを使用
export const odataClient = new ODataClient('http://your-server/odata', false);
```

## 🎨 デザインシステム

- **カラーパレット**: Indigo (Primary), Green (Success), Amber (Warning), Cyan (Info)
- **レスポンシブ**: モバイル、タブレット、デスクトップ対応
- **アニメーション**: フェードイン、ホバーエフェクト
- **ナビゲーション**: サイドバーメニュー

## 📚 関連パッケージ

- [recruitment-data-models](../recruitment-data-models): ODataモデル定義とバリデーション

## 🚀 次のステップ

- [ ] 応募者詳細ページの実装
- [ ] 求人の新規作成・編集機能
- [ ] 応募者のステージ変更機能
- [ ] 評価の追加・編集機能
- [ ] Firebase Authentication統合
- [ ] 実際のODataサーバー統合

## 📄 ライセンス

MIT
