//! Small linear algebra helpers shared by the model parsers and the rasterizer.

pub type Vec3 = [f32; 3];

pub fn add(a: Vec3, b: Vec3) -> Vec3 {
    [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

pub fn sub(a: Vec3, b: Vec3) -> Vec3 {
    [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

pub fn scale(a: Vec3, s: f32) -> Vec3 {
    [a[0] * s, a[1] * s, a[2] * s]
}

pub fn dot(a: Vec3, b: Vec3) -> f32 {
    a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

pub fn cross(a: Vec3, b: Vec3) -> Vec3 {
    [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0],
    ]
}

pub fn length(a: Vec3) -> f32 {
    dot(a, a).sqrt()
}

pub fn normalize(a: Vec3) -> Vec3 {
    let len = length(a);
    if len > 1e-12 {
        scale(a, 1.0 / len)
    } else {
        [0.0, 0.0, 0.0]
    }
}

/// A 4x4 matrix in row-major order, transforming column vectors (`v' = M * v`).
pub type Mat4 = [[f32; 4]; 4];

pub const IDENTITY: Mat4 = [
    [1.0, 0.0, 0.0, 0.0],
    [0.0, 1.0, 0.0, 0.0],
    [0.0, 0.0, 1.0, 0.0],
    [0.0, 0.0, 0.0, 1.0],
];

pub fn mul(a: &Mat4, b: &Mat4) -> Mat4 {
    let mut out = [[0.0; 4]; 4];
    for (row, target) in out.iter_mut().enumerate() {
        for (col, value) in target.iter_mut().enumerate() {
            *value = (0..4).map(|k| a[row][k] * b[k][col]).sum();
        }
    }
    out
}

pub fn translation(x: f32, y: f32, z: f32) -> Mat4 {
    [
        [1.0, 0.0, 0.0, x],
        [0.0, 1.0, 0.0, y],
        [0.0, 0.0, 1.0, z],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn scaling(x: f32, y: f32, z: f32) -> Mat4 {
    [
        [x, 0.0, 0.0, 0.0],
        [0.0, y, 0.0, 0.0],
        [0.0, 0.0, z, 0.0],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn rotation_x(degrees: f32) -> Mat4 {
    let (s, c) = degrees.to_radians().sin_cos();
    [
        [1.0, 0.0, 0.0, 0.0],
        [0.0, c, -s, 0.0],
        [0.0, s, c, 0.0],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn rotation_y(degrees: f32) -> Mat4 {
    let (s, c) = degrees.to_radians().sin_cos();
    [
        [c, 0.0, s, 0.0],
        [0.0, 1.0, 0.0, 0.0],
        [-s, 0.0, c, 0.0],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn rotation_z(degrees: f32) -> Mat4 {
    let (s, c) = degrees.to_radians().sin_cos();
    [
        [c, -s, 0.0, 0.0],
        [s, c, 0.0, 0.0],
        [0.0, 0.0, 1.0, 0.0],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn rotation_axis(axis: Vec3, degrees: f32) -> Mat4 {
    let a = normalize(axis);
    if length(a) < 0.5 {
        return IDENTITY;
    }
    let (s, c) = degrees.to_radians().sin_cos();
    let t = 1.0 - c;
    [
        [
            t * a[0] * a[0] + c,
            t * a[0] * a[1] - s * a[2],
            t * a[0] * a[2] + s * a[1],
            0.0,
        ],
        [
            t * a[0] * a[1] + s * a[2],
            t * a[1] * a[1] + c,
            t * a[1] * a[2] - s * a[0],
            0.0,
        ],
        [
            t * a[0] * a[2] - s * a[1],
            t * a[1] * a[2] + s * a[0],
            t * a[2] * a[2] + c,
            0.0,
        ],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn from_quaternion(q: [f32; 4]) -> Mat4 {
    let [x, y, z, w] = q;
    let len = (x * x + y * y + z * z + w * w).sqrt();
    if len < 1e-12 {
        return IDENTITY;
    }
    let (x, y, z, w) = (x / len, y / len, z / len, w / len);
    [
        [
            1.0 - 2.0 * (y * y + z * z),
            2.0 * (x * y - z * w),
            2.0 * (x * z + y * w),
            0.0,
        ],
        [
            2.0 * (x * y + z * w),
            1.0 - 2.0 * (x * x + z * z),
            2.0 * (y * z - x * w),
            0.0,
        ],
        [
            2.0 * (x * z - y * w),
            2.0 * (y * z + x * w),
            1.0 - 2.0 * (x * x + y * y),
            0.0,
        ],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

/// Applies Euler rotations in one of the six FBX axis orders (0 = XYZ .. 5 = ZYX).
pub fn from_trs_order(position: Vec3, rotation_degrees: Vec3, scale: Vec3, order: i32) -> Mat4 {
    let axis = |index: usize| match index {
        0 => rotation_x(rotation_degrees[0]),
        1 => rotation_y(rotation_degrees[1]),
        _ => rotation_z(rotation_degrees[2]),
    };
    let sequence: [usize; 3] = match order {
        1 => [0, 2, 1],
        2 => [1, 2, 0],
        3 => [1, 0, 2],
        4 => [2, 0, 1],
        5 => [2, 1, 0],
        _ => [0, 1, 2],
    };
    let r = mul(&axis(sequence[0]), &mul(&axis(sequence[1]), &axis(sequence[2])));
    let t = translation(position[0], position[1], position[2]);
    mul(&t, &mul(&r, &scaling(scale[0], scale[1], scale[2])))
}

/// Builds a column-vector matrix from the 12-value row-vector transform used by 3MF and AMF.
pub fn from_row_affine_12(values: &[f32; 12]) -> Mat4 {
    [
        [values[0], values[3], values[6], values[9]],
        [values[1], values[4], values[7], values[10]],
        [values[2], values[5], values[8], values[11]],
        [0.0, 0.0, 0.0, 1.0],
    ]
}

pub fn transform_point(m: &Mat4, p: Vec3) -> Vec3 {
    [
        m[0][0] * p[0] + m[0][1] * p[1] + m[0][2] * p[2] + m[0][3],
        m[1][0] * p[0] + m[1][1] * p[1] + m[1][2] * p[2] + m[1][3],
        m[2][0] * p[0] + m[2][1] * p[1] + m[2][2] * p[2] + m[2][3],
    ]
}

/// Transforms a direction by the inverse transpose of the upper 3x3 block.
pub fn transform_normal(m: &Mat4, n: Vec3) -> Vec3 {
    let a = [m[0][0] as f64, m[0][1] as f64, m[0][2] as f64];
    let b = [m[1][0] as f64, m[1][1] as f64, m[1][2] as f64];
    let c = [m[2][0] as f64, m[2][1] as f64, m[2][2] as f64];
    let cofactor = [
        [
            b[1] * c[2] - b[2] * c[1],
            -(b[0] * c[2] - b[2] * c[0]),
            b[0] * c[1] - b[1] * c[0],
        ],
        [
            -(a[1] * c[2] - a[2] * c[1]),
            a[0] * c[2] - a[2] * c[0],
            -(a[0] * c[1] - a[1] * c[0]),
        ],
        [
            a[1] * b[2] - a[2] * b[1],
            -(a[0] * b[2] - a[2] * b[0]),
            a[0] * b[1] - a[1] * b[0],
        ],
    ];
    let out = [
        cofactor[0][0] * n[0] as f64 + cofactor[0][1] * n[1] as f64 + cofactor[0][2] * n[2] as f64,
        cofactor[1][0] * n[0] as f64 + cofactor[1][1] * n[1] as f64 + cofactor[1][2] * n[2] as f64,
        cofactor[2][0] * n[0] as f64 + cofactor[2][1] * n[1] as f64 + cofactor[2][2] * n[2] as f64,
    ];
    normalize([out[0] as f32, out[1] as f32, out[2] as f32])
}
